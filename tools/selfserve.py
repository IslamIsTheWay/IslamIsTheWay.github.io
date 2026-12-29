# -*- coding: utf-8 -*-
"""Serve a folder on a free local port for the length of ONE test command.

functest.py and leakaudit.py use this when IITW_SERVE_DIR is set: the folder
is served at http://localhost:<free port>/ from a thread inside the test
process, and the server ends when the test ends. Nothing is left running, no
port is shared, and no separate server has to be started first — which is
what the unattended Monday task needs (a preview-server request there is
declined, because nobody is at the computer to approve it).

The address is "localhost", not 127.0.0.1, on purpose: js/main.js registers
the service worker only on https or on localhost, and the tests must see the
site exactly as it runs.
"""
import functools
import http.server
import socket
import threading


class _Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


class _DualStack(http.server.ThreadingHTTPServer):
    """Listen on IPv6 and IPv4 at once, so "localhost" works either way."""
    address_family = socket.AF_INET6
    daemon_threads = True
    # The default queue is 5. A page here asks for about 25 files at once, so
    # with two test runs side by side the sixth waiting request was refused,
    # a script never arrived, and the test reported a fault the site does not
    # have ("plPair is not defined").
    request_queue_size = 128

    def server_bind(self):
        try:
            self.socket.setsockopt(socket.IPPROTO_IPV6, socket.IPV6_V6ONLY, 0)
        except (AttributeError, OSError):
            pass
        super().server_bind()

    def handle_error(self, request, client_address):
        # The browser often drops a connection it no longer needs (audio,
        # a page it moved on from); that is not a test failure, so stay quiet.
        import sys
        if isinstance(sys.exc_info()[1], (ConnectionError, BrokenPipeError)):
            return
        super().handle_error(request, client_address)


def serve(directory):
    """Start serving `directory`; return its base URL, ending in '/'."""
    handler = functools.partial(_Quiet, directory=directory)
    try:
        srv = _DualStack(("::", 0), handler)
    except OSError:
        srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
        srv.daemon_threads = True
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return "http://localhost:%d/" % srv.server_address[1]

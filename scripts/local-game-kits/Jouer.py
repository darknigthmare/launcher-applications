"""Serve one pinned public game on the player's own device. Python 3.8+."""
import argparse
import html
import json
import mimetypes
import os
from pathlib import Path
import re
import shutil
import sys
import tempfile
import threading
from hashlib import sha256
from http.client import HTTPException
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.error import HTTPError, URLError
from urllib.parse import quote, unquote, urlsplit
from urllib.request import Request, urlopen
import webbrowser

ROOT = Path(__file__).resolve().parent
MIME = {
    ".html": "text/html; charset=utf-8", ".htm": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8", ".json": "application/json; charset=utf-8",
    ".webmanifest": "application/manifest+json", ".wasm": "application/wasm",
    ".svg": "image/svg+xml", ".webp": "image/webp", ".avif": "image/avif",
    ".ogg": "audio/ogg", ".woff": "font/woff", ".woff2": "font/woff2",
}
ASSET_EXTENSIONS = set(MIME) | set("""
    .txt .xml .csv .map .png .gif .jpg .jpeg .ico .bmp .apng .mp3 .wav .m4a
    .opus .flac .aac .mp4 .webm .ogv .vtt .ttf .otf .eot .glb .gltf .bin
    .ktx2 .basis .atlas .pck .data .frag .vert .glsl .wgsl
""".split())


def is_game_path(path):
    return (isinstance(path, str) and 0 < len(path) <= 2048
            and not any(ord(c) < 32 or c in '\\:?#\x7f' for c in path)
            and all(part and not part.startswith(".") for part in path.split("/"))
            and Path(path).suffix.lower() in ASSET_EXTENSIONS)


def read_game():
    data = json.loads((ROOT / "game.json").read_text(encoding="utf-8"))
    if (not isinstance(data, dict) or not isinstance(data.get("name"), str)
            or not data["name"].strip() or not isinstance(data.get("repo"), str)
            or not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9-]*/[A-Za-z0-9][A-Za-z0-9._-]*", data["repo"])
            or not isinstance(data.get("revision"), str) or not re.fullmatch(r"[a-f0-9]{40}", data["revision"])
            or not is_game_path(data.get("entry")) or not data["entry"].lower().endswith((".htm", ".html"))):
        raise ValueError("La configuration du jeu est invalide.")
    return data


def byte_range(value, size):
    if not value:
        return 0, size
    match = re.fullmatch(r"bytes=(\d*)-(\d*)", value.strip())
    if not match or not any(match.groups()) or size == 0:
        raise ValueError
    first, last = match.groups()
    if first:
        start, end = int(first), min(int(last) + 1, size) if last else size
    else:
        start, end = max(0, size - int(last)), size
    if start >= end:
        raise ValueError
    return start, end


class GameStore:
    def __init__(self, config):
        self.entry = config["entry"]
        self.remote = "https://raw.githubusercontent.com/{}/{}/".format(config["repo"], config["revision"])
        game_dir = ROOT / "cache-jeu" / config["repo"]
        self.port_file = game_dir / "port.txt"
        self.cache = game_dir / config["revision"]
        self.cache.mkdir(parents=True, exist_ok=True)
        self.locks = [threading.Lock() for _ in range(64)]

    def file(self, path):
        key = sha256(path.encode("utf-8")).hexdigest()
        dest = self.cache / key
        with self.locks[int(key[:2], 16) % len(self.locks)]:
            if dest.is_file():
                return dest
            request = Request(self.remote + quote(path, safe="/"), headers={"User-Agent": "Launcher-Jeux/1.0"})
            with urlopen(request, timeout=30) as src:
                if src.status != 200:
                    raise OSError("Réponse de téléchargement incomplète")
                tmp = None
                try:
                    with tempfile.NamedTemporaryFile(dir=self.cache, delete=False) as output:
                        tmp = Path(output.name)
                        shutil.copyfileobj(src, output, length=128 * 1024)
                        expected = src.headers.get("Content-Length")
                        if expected and output.tell() != int(expected):
                            raise OSError("Fichier reçu partiellement")
                    os.replace(tmp, dest)
                finally:
                    if tmp is not None and tmp.exists():
                        tmp.unlink()
        return dest


class Handler(BaseHTTPRequestHandler):
    def log_message(self, message, *args):
        # A first session can load hundreds of sprites. Keep the URL visible.
        pass

    def do_GET(self):
        self.serve(head=False)

    def do_HEAD(self):
        self.serve(head=True)

    def fail(self, code, message, head, extra=None):
        body = ("<!doctype html><html lang=fr><meta charset=utf-8><title>Accès au jeu</title>"
                "<h1>Accès au jeu</h1><p>{}</p></html>".format(html.escape(message))).encode()
        self.send_response(code)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        if extra:
            self.send_header(*extra)
        self.end_headers()
        if not head:
            self.wfile.write(body)

    def serve(self, head):
        port = self.server.server_port
        hosts = {"127.0.0.1:" + str(port), "localhost:" + str(port)}
        if port == 80:
            hosts.update({"127.0.0.1", "localhost"})
        if self.headers.get("Host", "").lower() not in hosts:
            return self.fail(403, "Ce jeu est accessible depuis cet ordinateur.", head)
        try:
            target = urlsplit(self.path)
            if target.scheme or target.netloc or not target.path.startswith("/"):
                raise ValueError
            path = unquote(target.path[1:], errors="strict")
        except (ValueError, UnicodeError):
            return self.fail(400, "Adresse incorrecte.", head)
        if not path:
            self.send_response(302)
            self.send_header("Location", "/" + quote(self.server.game.entry))
            self.send_header("Content-Length", "0")
            self.end_headers()
            return
        if path.endswith("/"):
            path += "index.html"
        if not is_game_path(path):
            return self.fail(404, "Ce fichier ne fait pas partie des ressources servies.", head)
        try:
            cached = self.server.game.file(path)
            size = cached.stat().st_size
        except HTTPError as error:
            if error.code == 404:
                return self.fail(404, "Fichier absent de cette version du jeu.", head)
            return self.fail(502, "GitHub n’a pas fourni ce fichier. Réessayez dans un instant.", head)
        except (HTTPException, URLError, OSError, ValueError):
            return self.fail(503, "Fichier indisponible. Vérifiez la connexion Internet et l’espace disque, puis rechargez la page.", head)
        requested = self.headers.get("Range")
        try:
            start, end = byte_range(requested, size)
        except ValueError:
            return self.fail(416, "Partie de fichier indisponible.", head, ("Content-Range", "bytes */" + str(size)))
        self.send_response(206 if requested else 200)
        self.send_header("Content-Type", MIME.get(Path(path).suffix.lower()) or mimetypes.guess_type(path)[0] or "application/octet-stream")
        self.send_header("Content-Length", str(end - start))
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Cache-Control", "no-cache")
        self.send_header("X-Content-Type-Options", "nosniff")
        if requested:
            self.send_header("Content-Range", "bytes {}-{}/{}".format(start, end - 1, size))
        self.end_headers()
        if not head:
            try:
                with cached.open("rb") as stream:
                    stream.seek(start)
                    remaining = end - start
                    while remaining:
                        chunk = stream.read(min(remaining, 128 * 1024))
                        if not chunk:
                            break
                        self.wfile.write(chunk)
                        remaining -= len(chunk)
            except (BrokenPipeError, ConnectionResetError):
                pass


class LocalServer(ThreadingHTTPServer):
    request_queue_size = 64


def start():
    parser = argparse.ArgumentParser(description="Ouvrir le jeu dans le navigateur local.")
    parser.add_argument("--port", type=int, help="Port local précis (0 pour un port libre).")
    parser.add_argument("--no-browser", action="store_true", help="Afficher l’adresse sans ouvrir le navigateur.")
    args = parser.parse_args()
    if args.port is not None and not 0 <= args.port <= 65535:
        parser.error("Le port doit être compris entre 0 et 65535.")
    config = read_game()
    store = GameStore(config)
    port = args.port
    if port is None:
        try:
            previous = int(store.port_file.read_text().strip())
            port = previous if 1 <= previous <= 65535 else 0
        except (ValueError, OSError):
            port = 0
    try:
        server = LocalServer(("127.0.0.1", port), Handler)
    except OSError:
        if args.port is not None or not port:
            raise
        server = LocalServer(("127.0.0.1", 0), Handler)
    with server:
        server.game = store
        if args.port is None:
            with tempfile.NamedTemporaryFile(dir=store.port_file.parent, delete=False, mode="w", encoding="ascii") as tmp:
                tmp.write(str(server.server_port))
            try:
                os.replace(tmp.name, store.port_file)
            finally:
                if os.path.exists(tmp.name):
                    os.unlink(tmp.name)
        url = "http://127.0.0.1:{}/{}".format(server.server_port, quote(store.entry))
        print("{}\n{}\nLaissez cette fenêtre ouverte. Pour arrêter le jeu, appuyez sur Ctrl+C.".format(config["name"], url), flush=True)
        if not args.no_browser:
            threading.Thread(target=webbrowser.open, args=(url,), daemon=True).start()
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    try:
        start()
    except (OSError, ValueError) as error:
        sys.exit("Démarrage impossible : " + str(error))

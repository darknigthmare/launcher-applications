"""Build reproducible local game kits from pinned, digest-checked startup files."""
import argparse
from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
import json
import os
from pathlib import Path
import re
from tempfile import NamedTemporaryFile
from urllib.parse import quote
from urllib.request import Request, urlopen
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

SOURCE = Path(__file__).resolve().parent
OUTPUT = SOURCE.parents[1] / "assets" / "downloads"
DEFAULT_CACHE = Path(os.environ.get("XDG_CACHE_HOME", Path.home() / ".cache")) / "launcher-local-games"


def startup_manifest(slug, config):
    manifest = json.loads((SOURCE / "bootstrap" / (slug + ".json")).read_text(encoding="utf-8"))
    repo = config["repo"]
    revision = config["revision"]
    if not re.fullmatch(r"[\w.-]+/[\w.-]+", repo) or not re.fullmatch(r"[0-9a-f]{40}", revision):
        raise ValueError(f"{slug}: invalid pinned source")
    if (manifest["repo"], manifest["revision"]) != (repo, revision):
        raise ValueError(f"{slug}: startup manifest and game config must use the same pinned source")
    files = manifest["files"]
    if config["entry"] not in files:
        raise ValueError(f"{slug}: missing game entry")
    for path, digest in files.items():
        if any(part in ("", ".", "..") for part in path.split("/")) or any(
            ord(char) < 32 or char in "\\:?#" for char in path
        ):
            raise ValueError(f"{slug}: invalid startup path {path!r}")
        if not re.fullmatch(r"[0-9a-f]{64}", digest):
            raise ValueError(f"{slug}: invalid SHA-256 for {path}")
    return files


def original_file(cache, repo, revision, path, digest):
    target = cache / digest
    if target.is_file():
        data = target.read_bytes()
        if sha256(data).hexdigest() == digest:
            return data
    url = f"https://raw.githubusercontent.com/{repo}/{revision}/{quote(path)}"
    with urlopen(Request(url, headers={"User-Agent": "LauncherLocalGameKitBuild"}), timeout=60) as response:
        data = response.read()
    if sha256(data).hexdigest() != digest:
        raise ValueError(f"{repo}@{revision}: SHA-256 mismatch for {path}")
    with NamedTemporaryFile(dir=cache, delete=False) as temporary:
        temporary.write(data)
    Path(temporary.name).replace(target)
    return data


def build(cache):
    cache.mkdir(parents=True, exist_ok=True)
    OUTPUT.mkdir(parents=True, exist_ok=True)
    games = json.loads((SOURCE / "games.json").read_text(encoding="utf-8"))
    for slug, config in games.items():
        startup = startup_manifest(slug, config)
        files = {name: (SOURCE / name).read_bytes() for name in ("Jouer.py", "Jouer-Windows.cmd", "README.txt")}
        guide = files["README.txt"].decode("utf-8")
        repo, revision = config["repo"], config["revision"]
        files["README.txt"] = (guide.replace("REPOSITORY", repo).replace("REVISION", revision)
                               .replace("ENTRY", config["entry"])).encode("utf-8")
        files["game.json"] = (json.dumps(config, indent=2, ensure_ascii=False) + "\n").encode("utf-8")

        def get_startup(item):
            path, digest = item
            # Jouer.py uses the original, case-sensitive POSIX path as its cache key.
            key = sha256(path.encode("utf-8")).hexdigest()
            return f"cache-jeu/{repo}/{revision}/{key}", original_file(cache, repo, revision, path, digest)

        with ThreadPoolExecutor(max_workers=8) as pool:
            files.update(pool.map(get_startup, startup.items()))

        with NamedTemporaryFile(dir=OUTPUT, delete=False) as temporary:
            target = Path(temporary.name)
        try:
            with ZipFile(target, "w") as archive:
                for name in sorted(files):
                    entry = ZipInfo(name, date_time=(2026, 12, 3, 0, 0, 0))
                    entry.create_system = 3
                    entry.external_attr = 0o100644 << 16
                    archive.writestr(entry, files[name], compress_type=ZIP_DEFLATED, compresslevel=9)
            target.chmod(0o644)
            target.replace(OUTPUT / (slug + ".zip"))
        finally:
            if target.exists():
                target.unlink()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--cache", type=Path, default=DEFAULT_CACHE, help="External cache of verified upstream bytes")
    build(parser.parse_args().cache)

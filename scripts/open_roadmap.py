"""Open Benchbook on its usual origin for a local desktop session."""

import http.client
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import time

SITE = Path(__file__).resolve().parents[1] / "site"
HOST = "127.0.0.1"
PORT = 4321
URL = f"http://{HOST}:{PORT}/"


def ready():
    connection = http.client.HTTPConnection(HOST, PORT, timeout=3)
    try:
        connection.request("GET", "/")
        response = connection.getresponse()
        if response.status != 200 or "<title>Course roadmap · Benchbook</title>".encode() not in response.read(65536):
            raise RuntimeError("Port 4321 is occupied by a different service.")
        return True
    except ConnectionRefusedError:
        return False
    finally:
        connection.close()


def start_site():
    astro = SITE / "node_modules/.bin/astro"
    if not astro.is_file():
        raise RuntimeError("Run npm ci in site/ to install Benchbook first.")
    subprocess.run(
        [astro, "dev", "--background", "--host", HOST, "--port", str(PORT)],
        cwd=SITE, check=True, timeout=12, stdin=subprocess.DEVNULL, stdout=sys.stderr,
    )
    for _ in range(20):
        if ready():
            return
        time.sleep(0.2)
    raise RuntimeError("The Astro server did not become ready on port 4321.")


def browser_command():
    if sys.platform == "darwin":
        return ["open", URL]
    if os.getenv("DISPLAY") or os.getenv("WAYLAND_DISPLAY"):
        return ["xdg-open", URL]
    # Desktop agents can have a stripped environment even with a live GUI.
    if not sys.platform.startswith("linux") or not shutil.which("systemd-run"):
        return None
    os.environ.setdefault("XDG_RUNTIME_DIR", f"/run/user/{os.getuid()}")
    active = subprocess.run(
        ["systemctl", "--user", "is-active", "--quiet", "graphical-session.target"],
        timeout=2, stderr=subprocess.DEVNULL,
    )
    if active.returncode == 0:
        return ["systemd-run", "--user", "--quiet", "--collect", "--wait", "xdg-open", URL]
    return None


def launch(event):
    if event.get("source", "startup") != "startup" or event.get("agent_id"):
        return "Skipped for an existing session or subagent."
    if os.getenv("CI") or os.getenv("SSH_CONNECTION") or os.getenv("BENCHBOOK_NO_OPEN") == "1":
        return "Automatic opening disabled."
    command = browser_command()
    if not command:
        return "No desktop display available."
    if not ready():
        start_site()
    subprocess.run(command, check=True, timeout=5, stdin=subprocess.DEVNULL, stdout=sys.stderr)
    return "Sent the roadmap to the desktop browser."


def main():
    hook = "--hook" in sys.argv
    try:
        result = launch(json.load(sys.stdin) if hook else {})
    except (OSError, RuntimeError, subprocess.SubprocessError, http.client.HTTPException, ValueError) as error:
        result = f"Could not open the roadmap. {error}"
    message = f"Benchbook {URL} {result}"
    if hook:
        print(json.dumps({"hookSpecificOutput": {"hookEventName": "SessionStart", "additionalContext": message}}))
    else:
        print(message)


if __name__ == "__main__":
    main()

import json
import os
import subprocess
import unittest
from unittest.mock import patch

import open_roadmap as launcher


class StartupTest(unittest.TestCase):
    def test_all_hook_commands(self):
        root = launcher.SITE.parent
        for path in (".codex/hooks.json", ".claude/settings.json", ".gemini/settings.json"):
            hook = json.loads((root / path).read_text())["hooks"]["SessionStart"][0]
            self.assertEqual(hook["matcher"], "startup")
            result = subprocess.run(
                hook["hooks"][0]["command"], cwd=root / "site", shell=True,
                env=dict(os.environ, CLAUDE_PROJECT_DIR=str(root), GEMINI_PROJECT_DIR=str(root),
                         BENCHBOOK_NO_OPEN="1"),
                input='{"source":"startup"}', text=True, capture_output=True, check=True,
            )
            context = json.loads(result.stdout)["hookSpecificOutput"]
            self.assertEqual(context["hookEventName"], "SessionStart")
            self.assertIn("disabled", context["additionalContext"])

    @patch.dict(os.environ, {"DISPLAY": ":0"}, clear=True)
    @patch.object(launcher.subprocess, "run")
    def test_reuse_start_and_skip(self, run):
        with patch.object(launcher, "ready", return_value=True):
            for source in ("compact", "resume", "clear"):
                launcher.launch({"source": source})
            launcher.launch({"source":"startup", "agent_id":"child"})
            run.assert_not_called()
            launcher.launch({"source":"startup"})
            self.assertEqual(run.call_count, 1)
            self.assertEqual(run.call_args.args[0][-1], launcher.URL)
        run.reset_mock()
        with patch.object(launcher, "ready", side_effect=[False, True]):
            launcher.launch({"source":"startup"})
            self.assertEqual(run.call_count, 2)
            self.assertIn("--background",run.call_args_list[0].args[0])

    @patch.dict(os.environ, {}, clear=True)
    @patch.object(launcher.sys, "platform", "linux")
    @patch.object(launcher.shutil, "which", return_value="systemd-run")
    @patch.object(launcher.subprocess, "run")
    def test_desktop_manager_only_when_graphical(self, run, which):
        run.return_value.returncode = 1
        self.assertIsNone(launcher.browser_command())
        run.return_value.returncode = 0
        self.assertEqual(launcher.browser_command()[-2:], ["xdg-open", launcher.URL])

    @patch.object(launcher.http.client, "HTTPConnection")
    def test_reject_other_server(self, connection):
        response = connection.return_value.getresponse.return_value
        response.status = 200
        response.read.return_value = b"<title>Unrelated site</title>"
        with self.assertRaises(RuntimeError):
            launcher.ready()

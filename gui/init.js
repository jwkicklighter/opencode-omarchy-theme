const plugin = require("@opencode/plugin")
const theme = require("./theme")

// Parse Omarchy's TOML with the system Python, isolated from project modules.
// Only the fixed script is executable; palette values are always data.
const read = `
import json, re, tomllib
from pathlib import Path
path = Path.home() / ".local/state/omarchy/current/theme/colors.toml"
with path.open("rb") as f:
    colors = tomllib.load(f)
print(json.dumps({k: v for k, v in colors.items()
                  if isinstance(v, str) and re.fullmatch(r"#[0-9a-fA-F]{6}", v)}))
`

module.exports = plugin.defineWindow((ctx) => {
  const Process = ctx.GetService("Process")
  let contribution
  let previous
  let revision = 0

  async function refresh() {
    const current = ++revision
    const result = await Process.RunAsync({ program: "/usr/bin/python3", args: ["-I", "-c", read], timeout: 5 })
    if (current !== revision || !result.ok || previous === result.stdout) return
    const spec = theme(JSON.parse(result.stdout))
    if (!spec) return
    if (contribution) contribution.Withdraw()
    contribution = ctx.AddTheme(spec)
    previous = result.stdout
  }

  async function poll() {
    await refresh()
    task.delay(3, poll)
  }

  task.spawn(async () => {
    const os = await Process.RunAsync({ program: "/usr/bin/cat", args: ["/etc/os-release"], timeout: 5 })
    const ids = ["ID=omarchy", 'ID="omarchy"', "ID='omarchy'"]
    if (!os.ok || !os.stdout.split("\n").some((line) => ids.includes(line))) return
    const home = await Process.RunAsync({ program: "/usr/bin/printenv", args: ["HOME"], timeout: 5 })
    if (!home.ok) return
    // `omarchy theme set` moves a staged directory into place, then writes theme.generation.
    const watcher = Process.Spawn({
      program: "/usr/bin/inotifywait",
      args: [
        "-mq", "-e", "moved_to,close_write", "--include", "/theme([.]generation)?/?$",
        "--format", "%f", home.stdout.trim() + "/.local/state/omarchy/current",
      ],
    })
    watcher.Output.Connect((stream) => {
      // A directory move and generation update can arrive in the same output chunk.
      if (stream === "stdout") task.spawn(refresh)
    })
    watcher.Exited.Connect(() => task.delay(3, poll))
    await refresh()
  })
})

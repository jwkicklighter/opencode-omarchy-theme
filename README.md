# Omarchy Theme for OpenCode Desktop

Select **Omarchy** once in OpenCode Desktop and the app follows your Omarchy
theme as you switch palettes. Both light and dark modes use the active palette.
The terminal UI is unchanged.

## Give this to your agent

Copy this prompt into an agent that can run commands on your Omarchy machine:

```text
Install jwkicklighter/opencode-omarchy-theme for my local OpenCode Desktop.
Check that /etc/os-release identifies Omarchy, /usr/bin/python3 can import
tomllib, /usr/bin/inotifywait is executable, and I can read
~/.local/state/omarchy/current/theme/colors.toml. If anything is missing,
stop and tell me what I need. Don't use sudo.

Check the global OpenCode config and local plugin folders for an existing
Omarchy Theme install. If it's absent, run:
opencode plugin add github:jwkicklighter/opencode-omarchy-theme

For a CLI install, verify the GitHub entry in the global config's plugins
array. Preserve my other plugins and settings. Report any errors. Leave
permission approval to me and explain how to enable Omarchy Theme and
select Omarchy in Desktop's Appearance settings.
```

## Install it yourself

You'll need OpenCode Desktop with [GUI plugin support](https://opencode.ai/docs/build/plugins/gui)
(experimental contract 1.15 or compatible), Omarchy Linux, Python 3.11+, and
`inotify-tools`. On Omarchy, install missing dependencies with
`sudo pacman -S --needed python inotify-tools`.

With the OpenCode v2 CLI and Git installed, run:

```sh
opencode plugin add github:jwkicklighter/opencode-omarchy-theme
```

**Prefer a ZIP?** [Download the source](https://github.com/jwkicklighter/opencode-omarchy-theme/archive/refs/heads/master.zip),
extract it, and copy the `gui` folder to `~/.config/opencode/plugins/omarchy`
so that `plugin.toml` sits directly inside `omarchy`. Use only one installation
method. No build or `npm install` is needed.

## Enable and verify

1. In Desktop, connect to the app's own server. Open **Settings → Extensions → Plugins**
   and enable **Omarchy Theme**. Review and approve the `process` permission.
2. Choose **Settings → Appearance → Theme → Omarchy**.
3. Switch themes in Omarchy. Desktop's colors should change within a few seconds.

The plugin uses `cat` and `printenv` to check the OS and home directory,
Python to read `~/.local/state/omarchy/current/theme/colors.toml`, and
`inotifywait` to watch for theme switches. If the watcher exits, the plugin
checks every three seconds. It launches these programs directly and makes
no network requests.

If **Omarchy** is missing, check that `/etc/os-release` declares `ID=omarchy`
and the palette contains `background`, `foreground`, and either `accent` or
`blue` as `#RRGGBB` values. Then click **Reload** on the plugin in Settings.

## Update or remove

To update a CLI installation:

```sh
opencode plugin update github:jwkicklighter/opencode-omarchy-theme
```

To uninstall it:

```sh
opencode plugin remove github:jwkicklighter/opencode-omarchy-theme
```

For a ZIP installation, replace the `omarchy` folder with the new `gui` folder
renamed to `omarchy`, or delete it to uninstall. Desktop may ask you to approve
the plugin again after an update.

## License

[MIT](LICENSE)

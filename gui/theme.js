module.exports = function theme(c) {
  const bg = c.background
  const fg = c.foreground
  const accent = c.accent || c.blue
  if (!bg || !fg || !accent) return
  const success = c.green || accent
  const error = c.red || accent
  const info = c.blue || accent
  const warning = c.yellow || accent
  const layer = c.lighter_background || c.selection || bg
  const deep = c.dark_background || bg
  const muted = c.muted || c.dark_foreground || fg
  const variant = {
    palette: {
      neutral: bg, ink: fg, primary: accent, success, error, info, warning,
      diffAdd: success, diffDelete: error,
    },
    overrides: {
      "background-bg-deep": deep,
      "background-stronger": deep,
      "background-bg-layer-01": layer,
      "background-bg-layer-02": layer,
      "background-bg-layer-03": c.selection || layer,
      "background-bg-layer-04": c.selection || layer,
      "background-bg-button-neutral": layer,
      "background-bg-contrast": fg,
      "background-bg-icon-button-contrast": fg,
      "background-bg-inverse": fg,
      "text-text-inverse": bg,
      "text-text-contrast": bg,
      "icon-icon-inverse": bg,
      "icon-icon-contrast": bg,
      "text-text-muted": muted,
      "icon-icon-muted": muted,
      "text-base": fg,
      "text-text-accent-hover": accent,
      "icon-icon-accent-hover": accent,
      "text-text-code-accent": accent,
      "syntax-comment": muted,
      "syntax-string": success,
      "syntax-keyword": c.magenta || accent,
      "syntax-primitive": c.orange || warning,
      "syntax-property": info,
      "syntax-type": c.cyan || info,
      "syntax-constant": c.orange || warning,
      "syntax-punctuation": fg,
      "syntax-variable": fg,
      "syntax-operator": c.cyan || info,
    },
  }
  // Omarchy publishes one active scheme. Match it even when Desktop forces the opposite scheme.
  return { id: "system", name: "Omarchy", light: variant, dark: variant }
}

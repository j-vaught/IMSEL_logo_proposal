// Standalone square icon tiles across all three visual treatments:
// (a) Dark-Tile Two-Tone, (b) Solid-Color High-Contrast, (c) Print-Outline.
#set page(width: 6.5in, height: auto, margin: (x: 0pt, top: 4pt, bottom: 6pt), fill: white)
#set text(font: "New Computer Modern", size: 9pt, fill: black)

#let ids = (
  ("core",     "Core"),
  ("maritime", "Maritime"),
  ("robotics", "Robotics"),
  ("vision",   "Vision"),
  ("radar",    "Radar"),
  ("cfd",      "CFD"),
  ("neural",   "Neural"),
  ("aerial",   "Aerial"),
)

#let row-panel(folder, suffix) = block(
  width: 6.5in,
  fill: white,
  stroke: 0.55pt + rgb("#333333"),
  radius: 0pt,
  inset: (x: 10pt, y: 9pt),
  std.grid(
    columns: (1fr,) * 8,
    column-gutter: 10pt,
    align: center + top,
    ..ids.map(((id, lbl)) => stack(
      dir: ttb,
      spacing: 4pt,
      image("../../assets/svg/" + folder + "/imsel-icon-" + id + "-" + suffix + ".svg", width: 42pt),
      text(size: 8pt, lbl),
    )),
  ),
)

#align(center, stack(
  dir: ttb,
  spacing: 10pt,
  stack(dir: ttb, spacing: 5pt,
    row-panel("icons-dark-tile", "dark"),
    align(center)[(a) Dark-Tile Two-Tone Icons],
  ),
  stack(dir: ttb, spacing: 5pt,
    row-panel("icons-color-tile", "color"),
    align(center)[(b) Solid-Color High-Contrast Icons],
  ),
  stack(dir: ttb, spacing: 5pt,
    row-panel("icons-print-tile", "print"),
    align(center)[(c) Print-Outline Icons],
  ),
))

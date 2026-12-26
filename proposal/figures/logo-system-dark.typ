// Modular IMSEL logo system overview (dark-video polarity).
// Directly imports vector SVGs from assets/svg/dark-slides/.
#set page(width: 6.5in, height: auto, margin: (x: 0pt, top: 4pt, bottom: 6pt), fill: white)
#set text(font: "New Computer Modern", size: 9.5pt, fill: black)

#let panel-w = 148pt
#let panel-h = 58pt

#let framed-dark(svg-path, img-w) = block(
  width: panel-w,
  height: panel-h,
  fill: rgb("#0E1318"),
  stroke: 0.55pt + rgb("#333333"),
  radius: 0pt,
  align(center + horizon, image(svg-path, width: img-w)),
)

#let items = (
  ("base",     "(a) Base",        94pt),
  ("core",     "(b) Core Lab",    126pt),
  ("maritime", "(c) Maritime",    126pt),
  ("robotics", "(d) Robotics",    126pt),
  ("vision",   "(e) Vision",      126pt),
  ("radar",    "(f) Radar",       126pt),
  ("cfd",      "(g) CFD",         126pt),
  ("neural",   "(h) Neural Nets", 126pt),
  ("aerial",   "(i) Aerial UAV",  126pt),
)

#align(center, std.grid(
  columns: (panel-w, panel-w, panel-w),
  column-gutter: 12pt,
  row-gutter: 10pt,
  align: center + top,
  ..items.map(((id, lbl, w)) => stack(
    dir: ttb,
    spacing: 5pt,
    framed-dark("../../assets/svg/dark-slides/imsel-" + id + "-dark.svg", w),
    align(center, lbl),
  )),
))

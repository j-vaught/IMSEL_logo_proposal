// Operational polarities comparison for the IMSEL Core Lattice lockup.
// Directly imports vector SVGs from assets/svg/.
#set page(width: 6.5in, height: auto, margin: (x: 0pt, top: 4pt, bottom: 6pt), fill: white)
#set text(font: "New Computer Modern", size: 9.5pt, fill: black)

#let panel-w = 228pt
#let panel-h = 72pt

#let framed(svg-path, bg: white) = block(
  width: panel-w,
  height: panel-h,
  fill: bg,
  stroke: 0.55pt + rgb("#333333"),
  radius: 0pt,
  align(center + horizon, image(svg-path, width: 192pt)),
)

#align(center, std.grid(
  columns: (panel-w, panel-w),
  column-gutter: 12pt,
  row-gutter: 10pt,
  align: center + top,

  stack(dir: ttb, spacing: 5pt,
    framed("../../assets/svg/light-slides/imsel-core-light.svg", bg: white),
    align(center)[(a) Light Slide],
  ),
  stack(dir: ttb, spacing: 5pt,
    framed("../../assets/svg/dark-slides/imsel-core-dark.svg", bg: rgb("#0E1318")),
    align(center)[(b) Dark Video],
  ),
  stack(dir: ttb, spacing: 5pt,
    framed("../../assets/svg/print-outline/imsel-core-print.svg", bg: white),
    align(center)[(c) Print Outline],
  ),
  stack(dir: ttb, spacing: 5pt,
    framed("../../assets/svg/print-outline/imsel-core-print-mono.svg", bg: white),
    align(center)[(d) Monochrome Print],
  ),
))

// Web, GitHub, LinkedIn, and YouTube avatars alongside the wide orbital title-slide lockup.
// Directly imports vector SVGs from assets/svg/social/ and assets/svg/orbit/.
#set page(width: 6.5in, height: auto, margin: (x: 0pt, top: 4pt, bottom: 6pt), fill: white)
#set text(font: "New Computer Modern", size: 9.5pt, fill: black)

#let h-box = 104pt

#align(center, std.grid(
  columns: (106pt, 106pt, 232pt),
  column-gutter: 12pt,
  align: center + top,

  stack(dir: ttb, spacing: 5pt,
    block(width: 106pt, height: h-box, fill: white, stroke: 0.55pt + rgb("#333333"), radius: 0pt,
      align(center + horizon, image("../../assets/svg/social/imsel-avatar-wordmark.svg", width: 76pt))
    ),
    align(center)[(a) Wordmark Avatar],
  ),
  stack(dir: ttb, spacing: 5pt,
    block(width: 106pt, height: h-box, fill: white, stroke: 0.55pt + rgb("#333333"), radius: 0pt,
      align(center + horizon, image("../../assets/svg/social/imsel-avatar-icon.svg", width: 76pt))
    ),
    align(center)[(b) Core Icon Avatar],
  ),
  stack(dir: ttb, spacing: 5pt,
    block(width: 232pt, height: h-box, fill: white, stroke: 0.55pt + rgb("#333333"), radius: 0pt,
      align(center + horizon, image("../../assets/svg/orbit/imsel-orbit-light.svg", width: 204pt))
    ),
    align(center)[(c) Title-Slide Orbital Lockup],
  ),
))

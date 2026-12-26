#set page(
  paper: "us-letter",
  margin: (top: 0.88in, bottom: 0.88in, left: 0.9in, right: 0.9in),
  numbering: "1",
)
#set text(
  font: "New Computer Modern",
  size: 10.5pt,
  fill: black,
)
#set par(
  justify: true,
  leading: 0.6em,
  spacing: 0.85em,
)
#set heading(numbering: "1.1")
#show heading.where(level: 1): it => block(sticky: true, above: 1.15em, below: 0.4em)[
  #text(size: 12.5pt, weight: "bold")[
    #if it.numbering != none { counter(heading).display(it.numbering); h(0.45em) }
    #it.body
  ]
]
#show heading.where(level: 2): it => block(sticky: true, above: 0.9em, below: 0.3em)[
  #text(size: 10.8pt, weight: "bold")[
    #if it.numbering != none { counter(heading).display(it.numbering); h(0.45em) }
    #it.body
  ]
]
#show outline.entry.where(level: 1): it => {
  v(0.25em, weak: true)
  strong(it)
}
#show figure.caption: it => {
  v(0.28em)
  set text(size: 9.2pt)
  set par(justify: true, leading: 0.54em)
  it
}

// Header: Title + Lab Name only
#align(left)[
  #text(size: 17pt, weight: "bold")[Update and Modernization of the IMSEL Research Group Logo]
  #v(0.35em)
  #text(size: 10.5pt)[Integrated Multiphysics and Systems Engineering Laboratory (IMSEL)]
  #v(0.55em)
  #line(length: 100%, stroke: 0.6pt + black)
]

#v(0.35em)
#block(
  width: 100%,
  stroke: 0.55pt + black,
  radius: 0pt,
  inset: (x: 11pt, y: 9pt),
)[
  #set text(size: 9.5pt)
  #outline(title: text(size: 10.5pt, weight: "bold")[Contents], indent: 1.4em, depth: 2)
]

#v(0.4em)

= Current Logo & Logo Requirements

== Laboratory Research Scope

The Integrated Multiphysics and Systems Engineering Laboratory (IMSEL) conducts fundamental and applied research at the intersection of computational physics and autonomous engineering systems. Our active portfolio spans high-fidelity computational fluid dynamics (CFD) and finite element modeling, reduced-order and surrogate modeling, and deployed cyber-physical autonomy across maritime surface vessels, robotics, computer vision, marine radar, neural perception, and aerial vehicles. Because the group bridges theoretical simulation and physical field testing across multiple disciplines, our visual identity must represent both the cohesive laboratory and the distinct sub-teams operating within it.

== Deployment Environments and Platform Constraints

In daily operation, the laboratory mark appears across a wide range of digital and physical environments. Most frequently, researchers place the logo inside light PowerPoint presentations and software interfaces, where it sits beside University of South Carolina branding. The mark is also deployed on dark laboratory websites, field-trial video overlays, color printed posters, and monochrome black-and-white laser printouts. Beyond documents and slides, the identity serves as the profile icon for our GitHub organization, LinkedIn page, YouTube channel, and website favicons, as well as physical vinyl decals and laser-etched plates mounted onto autonomous boats, sensor enclosures, and Pelican cases.

== Deficiencies of the Unmodified Legacy Logo

Currently, however, a single static logo file is used everywhere without any modifications regardless of where it is placed. As shown in Figure 1 (left), the existing IMSEL mark pairs a stretched italic wordmark with four literal vignettes wrapped inside an orbital swoosh, i.e., an articulated industrial robot arm, a missile silhouette, scattered square pixels, and a tapering arc. Reusing this unmodified graphic across every medium creates four operational failures. First, the fine interior joints of the robot arm, the narrow fins of the missile, and the detached pixels undergo severe spatial aliasing when shrunk to slide corners, browser favicons, or 24-pixel GitHub and YouTube comment icons. Second, the wide aspect ratio and unpadded outer swoosh clip awkwardly inside circular YouTube masks and square LinkedIn or GitHub profile frames. Third, dropping a single unadapted file onto dark websites, light slides, and monochrome printouts causes poor contrast, heavy toner waste, and palette friction between the legacy blue-and-orange colors and university garnet. Fourth, the literal missile and industrial arm motifs no longer reflect the breadth of our current maritime, perception, radar, and multiphysics research. Ergo, preserving the existing file through minor touch-ups cannot meet our multi-platform requirements, which motivates a modular redesign built from first principles.

#figure(
  grid(
    columns: (1fr, 1fr),
    gutter: 12pt,
    box(
      width: 100%,
      height: 92pt,
      fill: black,
      stroke: 0.55pt + black,
      radius: 0pt,
      inset: 6pt,
      align(center + horizon)[
        #image("legacy-imsel-black.png", height: 76pt)
      ]
    ),
    box(
      width: 100%,
      height: 92pt,
      fill: white,
      stroke: 0.55pt + black,
      radius: 0pt,
      inset: 10pt,
      align(center + horizon)[
        #image("../assets/svg/light-slides/imsel-base-light.svg", width: 72%)
      ]
    ),
  ),
  caption: [Side-by-side comparison of the unmodified legacy IMSEL logo on its native black background (left) and the proposed base IMSEL monolith (right). The proposed mark eliminates fine literal vignettes and establishes a high-contrast geometric boundary suited to small screens, slides, and hardware.]
)

= Design Principles & Evaluation

== Monolith Geometry, Typography, and Optical Balance

We developed the proposed identity by evaluating established modular branding systems used by interdisciplinary engineering laboratories and technology organizations, including grid-tile marks, open technical nameplates, optical reticles, and solid chamfered blocks. Through iterative visual testing across slide mockups, dark video frames, and small-scale icon stress checks, we converged on an expanding obsidian monolith anchored by a custom all-caps architectural wordmark. Rather than relying on arbitrary decoration, we grounded each geometric decision in the physical and mathematical principles that unify IMSEL's work.

The outer enclosure is a solid rectangular monolith truncated symmetrically at 45 degrees on the upper-left and lower-right vertices. In continuum mechanics and aerodynamics, a 45-degree boundary corresponds both to a canonical structural stress-relief bevel that eliminates singular corner concentrations and to the characteristic wave angle of a Mach 1.41 oblique shockwave. Truncating two opposing corners creates a diagonal directional manifold across the plate, conveying forward momentum without resorting to literal swooshes or arrows. Within the enclosure, the custom IMSEL lettering maintains an optically uniform stroke weight across every character. Removing the vertical spine of the letter E yields three parallel horizontal strata with an accented central bar, encoding the laboratory's multi-fidelity computational hierarchy, i.e., high-fidelity physics simulation (CFD and finite element modeling) at the base, reduced-order surrogate modeling in the highlighted middle stratum, and real-time physical autonomy at the apex. Because the open upper-right cavity above the cantilevered foot of the letter L shifts the perceived center of mass to the left under strict geometric centering, we translated the wordmark rightward by 3.8 coordinate units inside the base plate to restore optical equilibrium.

== Expanding State-Space Architecture and Core Lattice

To represent a broad research group without forcing every topic into a cluttered collage, we structured the monolith as an expanding state-space container. In its compact default state, the pure IMSEL monolith stands cleanly on its own with a cobalt central E bar. When a presentation, video, repository, or test platform focuses on a specific research area, the right boundary of the monolith expands cleanly without shifting the coordinates of the IMSEL letters, opening a dedicated 48-by-48 modular icon bay behind a vertical accent divider. For general laboratory use where an icon is desired, the bay holds the four-square Core Lattice, where three open boundary subdomains couple into one solid cobalt node as a direct visual analogy for numerical domain decomposition. Each square maintains an identical 16-by-16 outer bounding box after accounting for stroke-width half-insets so the solid node never appears undersized.

== Dynamic Video Kinematics and Long-Term Team Extensibility

Critically, we engineered this expanding architecture to work natively in video formats and to accommodate future changes to the research team. Because the IMSEL wordmark remains stationary as the enclosure widens, the logo transitions naturally into a dynamic intro animation for lab videos and website headers. The motion sequence opens on the compact base monolith, expands rightward to introduce Maritime, cycles along a smooth geometric acceleration curve through all seven active research groups, fans those high-contrast tiles into an orbital ring around IMSEL, and merges them cleanly on top of the expanded bay into the four squares of the Core Lattice. Equally important, locking all icons to a strict 48-by-48 geometric grid with uniform bold strokes ensures long-term team extensibility. When new grants establish additional sub-groups or existing teams evolve, researchers can author a new icon on the same grid and slot it directly into the monolith without redesigning the core laboratory identity.

== Chromatic Orthogonality, Small-Scale Polish, and Multi-Polarity Export

During evaluation, we identified and corrected two practical failure modes observed in early drafts. First, our initial sub-group colors clustered within the blue-to-teal range, which caused Maritime, CFD, Robotics, and Radar to blur together on low-contrast lecture-hall projectors. We resolved this by distributing all eight accents across maximally separated hues while excluding university garnet and lightening the CFD wind-tunnel slate gray so it stays clearly distinct from black ink in print. Second, fine internal details in early versions of Neural Networks, Radar, and Aerial UAV degraded below 32 pixels. Thickening all icon strokes into a unified band and removing low-contrast opacity fills from the bottom CFD sine wave restored crisp legibility down to 16 pixels.

Finally, instead of forcing one unmodified graphic onto every surface, we export purpose-built polarities and crop-safe formats for every operational context. Figure 2 illustrates all four lockup polarities for the Core Lattice mark, i.e., obsidian plates for light PowerPoint slides and software, inverted white plates for dark websites and video frames, white plates with crisp black outlines for toner-efficient color printing, and pure black-ink outlines for monochrome printing and laser etching. For GitHub, LinkedIn, YouTube, and browser favicons, we export dedicated 1024-by-1024 full-bleed obsidian avatars with circular safe-zone padding in two complementary forms, i.e., the pure IMSEL wordmark for profile headers and the padded Core Lattice icon for favicons and compact badges, alongside a bilaterally symmetric orbital lockup for wide presentation title slides. Ergo, the completed system resolves every operational limitation of the legacy mark while providing a rigorous, extensible foundation for future laboratory growth.

#figure(
  image("figures/polarities-comparison.pdf", width: 100%),
  caption: [Expanded IMSEL Core Lattice lockup across all four operational polarities, i.e., light slides, dark websites and video frames, color-accented print outline, and pure monochrome print outline.]
)

#pagebreak()
#counter(heading).update(0)
#set heading(numbering: "A.1")

= Appendix: Specifications and Complete Asset Catalog

The tables and figures below document the exact geometric parameters, animation timings, chromatic values, and complete visual inventory exported in the repository. All multi-panel figures directly import the production vector SVG files.

== Geometric, Export, and Motion Parameters

#figure(
  {
    set text(size: 9.0pt)
    table(
      columns: (auto, 1fr),
      inset: 4.5pt,
      align: (left, left),
      stroke: 0.5pt + black,
      [*Parameter*], [*Specification*],
      [Base monolith viewBox / export], [`184 × 56` units (`1840 × 560` px transparent PNG, SVG)],
      [Expanded monolith viewBox / export], [`248 × 56` units (`2480 × 560` px transparent PNG, SVG)],
      [Perimeter chamfer & print stroke], [45-degree symmetric bevel (`8.0` units); print outline stroke `2.4` units],
      [Wordmark stroke & optical offset], [Uniform `4.45–4.60` units; `+3.8` unit rightward shift on base plate],
      [Modular icon bay & stroke range], [`48 × 48` unit grid (rendered at `0.79` scale); bold strokes `2.6–3.6` units],
      [Core Lattice bounding boxes], [Four equal `16 × 16` outer squares (`1.5`-unit half-stroke inset on outlines)],
      [Standalone square icon tiles], [`512 × 512` px transparent PNG and SVG (dark, solid-color, and print-outline)],
      [Web / GitHub / YouTube avatars], [`1024 × 1024` px full-bleed `#111315` square, `18–21%` circular safe zone],
      [Orbital title-slide lockup], [`600 × 300` viewBox (`2400 × 1200` px transparent PNG, SVG), light and dark],
      [Intro video & GIF animation], [`1320 × 568` px MP4 (`30` fps, `8.5` s); `720` px GIF (`20` fps); `0.81×` beat decay],
    )
  },
  caption: [Geometric, export, and motion-kinematics parameters for the IMSEL modular identity system.]
)

== Track-Coded Chromatic Specification

#figure(
  {
    set text(size: 8.8pt)
    table(
      columns: (auto, auto, auto, auto, auto, 1fr),
      inset: 4.2pt,
      align: (left, left, left, left, left, left),
      stroke: 0.5pt + black,
      [*Module*], [*Color Name*], [*Light Slide*], [*Dark / Print*], [*Color Tile*], [*Icon Geometry*],
      [Core Lab], [Cobalt Blue], [`#3B82F6`], [`#2563EB`], [`#2563EB`], [Equal 16-by-16 four-square lattice],
      [Maritime], [Electric Cyan], [`#22D3EE`], [`#0891B2`], [`#0891B2`], [Raked-bow cutter vessel and sine wake],
      [Robotics], [Industrial Copper], [`#FB923C`], [`#EA580C`], [`#EA580C`], [Chunky tapered arm and symmetric gripper],
      [Vision], [Spectral Magenta], [`#F472B6`], [`#DB2777`], [`#DB2777`], [Minimal camera silhouette and circular lens],
      [Radar], [Phosphor Green], [`#4ADE80`], [`#16A34A`], [`#16A34A`], [Rotating sweep beam with fading trails],
      [CFD], [Wind-Tunnel Slate], [`#A3B3C6`], [`#78889D`], [`#64748B`], [Three true sine waves, high to low amplitude],
      [Neural Nets], [Electric Violet], [`#A78BFA`], [`#7C3AED`], [`#7C3AED`], [Thickened Bezier graph with solid nodes],
      [Aerial UAV], [Aviation Gold], [`#FACC15`], [`#CA8A04`], [`#CA8A04`], [Bold X-frame airframe and open rotor arcs],
    )
  },
  caption: [Chromatic specification across obsidian plates (Light Slide), white plates and print outlines (Dark / Print), and solid standalone tiles (Color Tile). Primary plate fills are obsidian (`#111315`) and white (`#F8FAFC` / `#FFFFFF`).]
)

#pagebreak()

== Complete Visual Asset Catalog

#figure(
  image("figures/logo-system-overview.pdf", width: 100%),
  caption: [Complete light-slide lockup family (obsidian monolith plates) for PowerPoint presentations and light software interfaces.]
)

#figure(
  image("figures/logo-system-dark.pdf", width: 100%),
  caption: [Complete dark-background lockup family (white monolith plates) for dark websites and field-trial video overlays.]
)

#pagebreak()

#figure(
  image("figures/logo-system-print.pdf", width: 100%),
  caption: [Complete print-friendly outline lockup family (white plates with black outlines and track-coded accents) for matte color printing.]
)

#figure(
  image("figures/logo-system-mono.pdf", width: 100%),
  caption: [Complete pure monochrome lockup family (black ink on white) for grayscale printing, publications, and single-color hardware decals.]
)

#pagebreak()

#figure(
  image("figures/icon-tiles-comparison.pdf", width: 100%),
  caption: [Complete set of standalone 512-by-512 chamfered square icon tiles across dark-tile two-tone, solid-color high-contrast, and print-outline styles.]
)

#v(0.6em)

#figure(
  image("figures/social-and-orbit.pdf", width: 100%),
  caption: [Dedicated 1024-by-1024 circle-safe digital avatars for GitHub, LinkedIn, YouTube, and website favicons, alongside the transparent orbital title-slide lockup.]
)

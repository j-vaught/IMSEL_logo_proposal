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
#set heading(numbering: none)
#show heading.where(level: 1): it => block(sticky: true, above: 1.05em, below: 0.35em)[
  #text(size: 12.5pt, weight: "bold", it.body)
]
#show heading.where(level: 2): it => block(sticky: true, above: 0.85em, below: 0.28em)[
  #text(size: 11pt, weight: "bold", it.body)
]
#show figure.caption: it => {
  v(0.3em)
  set text(size: 9.5pt)
  set par(justify: true, leading: 0.55em)
  it
}

// Header block
#align(left)[
  #text(size: 17pt, weight: "bold")[Modular Visual Identity Proposal for the Integrated Multiphysics and Systems Engineering Laboratory]
  #v(0.45em)
  #text(size: 10.5pt)[J.C. Vaught]
  #linebreak()
  #text(size: 10pt)[Integrated Multiphysics and Systems Engineering Laboratory (IMSEL), Department of Mechanical Engineering, University of South Carolina]
  #v(0.55em)
  #line(length: 100%, stroke: 0.6pt + black)
]

#v(0.5em)

= Motivation

A research laboratory identity functions as an operational instrument rather than an ornamental badge. Across presentations, websites, field-trial videos, software repositories, and physical test platforms, the mark must communicate institutional competence under extreme changes in scale, lighting, and viewing distance. Most commonly, our laboratory logo appears in the corner of PowerPoint slides alongside University of South Carolina branding, in video overlays recorded during maritime and robotic field experiments, and as matte decals mounted directly onto hardware enclosures and autonomous vessels.

An identity that fails under any of those operating conditions imposes friction on every researcher who prepares slides or deploys equipment. When fine details collapse at low pixel counts or an entrenched palette clashes with surrounding university colors, presenters either omit the mark or distort it to fit the medium. We propose a unified, modular redesign for the Integrated Multiphysics and Systems Engineering Laboratory (IMSEL) that treats logo construction as an engineering problem governed by geometric clarity, scale invariance, and modular extensibility.

= Existing Logo

The existing IMSEL logo combines a stretched italic wordmark with four literal vignettes arranged around an orbital swoosh, i.e., an articulated industrial robot arm, a missile silhouette, scattered square pixels, and a tapering arc. Figure 1 compares the legacy monochrome mark with the proposed base monolith at comparable visual width. While the legacy composition attempted to summarize historical project domains in a single graphic, the resulting geometry exhibits three structural deficiencies.

First, the fine interior joints of the robot arm, the narrow fins of the rocket, and the detached pixel fragments undergo severe spatial aliasing when scaled down for slide corners, browser favicons, or vinyl equipment decals. Second, the literal imagery no longer aligns with the laboratory's active research portfolio, which now centers on maritime autonomy, computer vision, marine radar, robotics, computational fluid dynamics (CFD), neural perception, and aerial platforms. Third, the legacy blue and orange palette competes visually with university garnet on shared presentation templates. Ergo, an incremental cleanup of the existing graphic cannot resolve its underlying representational and geometric constraints, which motivates a clean redesign built from first principles.

#figure(
  grid(
    columns: (1fr, 1fr),
    gutter: 12pt,
    box(
      width: 100%,
      height: 94pt,
      fill: black,
      stroke: 0.55pt + black,
      radius: 0pt,
      inset: 6pt,
      align(center + horizon)[
        #image("legacy-imsel-black.png", height: 78pt)
      ]
    ),
    box(
      width: 100%,
      height: 94pt,
      fill: white,
      stroke: 0.55pt + black,
      radius: 0pt,
      inset: 10pt,
      align(center + horizon)[
        #image("../assets/svg/light-slides/imsel-base-light.svg", width: 72%)
      ]
    ),
  ),
  caption: [Comparison between the legacy IMSEL logo on its native black background (left) and the proposed base IMSEL monolith (right) rendered at comparable visual scale. The proposed mark removes fine literal vignettes and establishes a high-contrast geometric enclosure that remains legible across small slide corners and hardware markings.]
)

= Design Methodology and Theoretical Foundations

We developed the proposed identity through an iterative design process that evaluated four structural paradigms used by interdisciplinary research institutions and engineering organizations, i.e., grid tiles, open spec plates, corner reticles, and solid split-blocks. Rather than selecting an arbitrary decorative emblem, we derived each geometric feature from the physical and mathematical principles that unify IMSEL's work.

== Geometric Boundary Conditions and the 45-Degree Chamfer

The primary enclosure takes the form of a solid rectangular monolith truncated symmetrically at 45 degrees on the upper-left and lower-right vertices. In continuum mechanics and fluid dynamics, a 45-degree boundary represents both the canonical structural stress-relief bevel that eliminates singular corner concentrations and the characteristic wave angle associated with a Mach 1.41 oblique shockwave. Removing two opposing orthogonal corners establishes a diagonal directional manifold across the plate, guiding visual flow from the leading upper-left edge to the trailing lower-right edge without resorting to literal arrows or curved swooshes. Ergo, the outer silhouette encodes hydrodynamic, aerodynamic, and structural discipline directly into the container boundary.

== Tri-Bar Multi-Fidelity Spectral Coupling

Within the custom all-caps IMSEL wordmark, every letter shares an optically uniform stroke weight between 4.45 and 4.60 coordinate units, ensuring consistent contrast across printed documents and dark video frames. The defining typographic feature is the letter E, where we removed the vertical spine to yield three parallel horizontal strata with an accented central bar. These three bars represent the multi-fidelity computational hierarchy at the heart of IMSEL's research mission. The lower bar grounds the laboratory in high-fidelity first-principles modeling, i.e., CFD and finite element simulations. The highlighted central bar represents reduced-order and surrogate modeling, which bridges intractable physical equations to real-time computation. The upper bar represents deployed intelligent and autonomous systems operating in the physical environment. Thus, the wordmark embeds the laboratory's core intellectual architecture inside its own lettering.

== Compensated Optical Mass Distribution

Initial drafts centered the IMSEL wordmark strictly by its mathematical bounding box inside the base monolith. However, due to the open upper-right cavity above the horizontal foot of the letter L, geometric centering produced an apparent center-of-mass shift to the left and left excess negative space along the right edge. We resolved this imbalance by shifting the wordmark 3.8 coordinate units rightward within the unexpanded 184-unit plate. Here, the offset balances the moment of visual inertia between the dense vertical stem of I and the cantilevered foot of L, achieving optical equilibrium on both light and dark surfaces.

== Domain Decomposition and the Four-Square Core Lattice

A central design question concerned how a single general-purpose laboratory mark should represent an intentionally broad research portfolio. Early iterations tested orbital rings, harmonic waves, and isometric cubes. While visually distinct, literal physics motifs either risked aliasing at small scale or over-emphasized one research area at the expense of others. We resolved this tension through two complementary states of the monolith. In its compact unexpanded state, the pure IMSEL monolith stands alone with a cobalt central E bar, eliminating the need to compress every discipline into a single symbol. When a standalone emblem or unified laboratory mark is required, the monolith expands rightward to enclose the Core Lattice, i.e., four squares arranged in a 2-by-2 orthogonal grid where three open boundary cells couple into one solid cobalt node.

In numerical multiphysics, complex coupled problems are solved through domain decomposition, where distinct physical subdomains exchange boundary fluxes across a shared computational grid. Each square in the Core Lattice is constructed to occupy an identical 16-by-16 outer bounding box after accounting for half-stroke insets on the three outlined cells, preventing the solid cell from appearing undersized. Ergo, the four-square lattice serves simultaneously as a direct visual analogy for coupled domain decomposition and as a structural blueprint for our modular sub-group system.

#figure(
  image("figures/polarities-comparison.pdf", width: 100%),
  caption: [Expanded IMSEL Core Lattice lockup across all four operational polarities, i.e., light slides, dark video frames, color-accented print outline, and pure monochrome print outline. Retaining the 45-degree chamfered perimeter as a crisp black outline eliminates heavy solid toner coverage on printed documents while preserving the exact silhouette.]
)

= Modular Track-Coded Architecture

Because IMSEL encompasses distinct active research teams, we designed the right side of the monolith as a modular operator slot. Whenever a researcher prepares a presentation, repository header, or hardware decal for a specific research area, the dark plate expands cleanly to host a domain icon constructed on a shared 48-by-48 geometric grid. Every icon uses uniform stroke weights between 2.6 and 3.6 units and crisp geometric curves, which ensures that thin internal gaps do not collapse when scaled down to 24-pixel or 16-pixel avatars.

To make sub-teams immediately distinguishable across lecture halls and washed-out conference projectors, we rejected our initial palette, where five sub-groups clustered within the blue-to-teal spectrum. Instead, we applied chromatic orthogonality across the perceptual color wheel while deliberately excluding university garnet. Core Lab retains cobalt as the institutional anchor. Maritime takes electric cyan with a sleek raked-bow cutter profile. Robotics shifts to industrial copper with a chunky mechanical arm and symmetric two-finger gripper. Vision adopts spectral magenta with a minimal camera body and single circular lens. Radar takes phosphor green with a rotating sweep beam and three fading angular trail lines. CFD uses a lighter wind-tunnel slate gray with three mathematically exact sine waves progressing from high amplitude at the top to minimal amplitude at the bottom, reflecting boundary-layer shear growth away from a wall while maintaining clear visual separation from black ink on printed pages. Neural Networks uses electric violet with thickened curved edges and bold nodes, while Aerial UAV takes aviation gold with wide-spaced rotor rings. Figures 3 through 6 present the complete nine-variant lockup family across all four operational polarities, i.e., light slides, dark video frames, color-accented print outlines, and pure monochrome print outlines, and Table 1 summarizes the chromatic specification.

#figure(
  image("figures/logo-system-overview.pdf", width: 100%),
  caption: [Complete IMSEL modular logo family for light presentation slides (obsidian monolith plates), spanning the unexpanded base wordmark, the unified Core Lab lattice, and all seven track-coded research group variants.]
)

#figure(
  image("figures/logo-system-dark.pdf", width: 100%),
  caption: [Complete IMSEL modular logo family for dark presentation slides and field-trial video overlays (white monolith plates with dark ink and saturated track accents).]
)

#figure(
  image("figures/logo-system-print.pdf", width: 100%),
  caption: [Complete print-friendly outline family (white monolith plates bounded by a crisp black perimeter) with track-coded accents for matte paper documents and low-toner handouts.]
)

#figure(
  image("figures/logo-system-mono.pdf", width: 100%),
  caption: [Complete pure monochrome family rendered solely in black ink on white for grayscale publication, black-and-white laser printing, and single-color vinyl or laser-etched hardware plates.]
)

#figure(
  {
    set text(size: 9.0pt)
    table(
      columns: (auto, auto, auto, auto, auto, 1fr),
      inset: 4.5pt,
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
  caption: [Track-coded color specification and icon inventory for the IMSEL modular system. Accent hex values are tuned separately for obsidian plates (Light Slide), white plates and print outlines (Dark / Print), and solid standalone tiles (Color Tile).]
)

= Applications and Motion Kinematics

We designed the asset package to support five primary operational environments without manual recoloring or distortion. On light PowerPoint slides, the obsidian monolith sits cleanly beside University of South Carolina garnet headers without competing in hue. On dark video frames and sensor-fusion demonstrations, the polarity inverts to a crisp white monolith with dark ink and saturated accents, maintaining identical visual mass. For printed papers, letterheads, and matte hardcopy handouts where large solid fills consume excess toner, we provide a print-friendly outline variant consisting of a white chamfered plate bounded by a crisp black perimeter in both track-accented and pure monochrome forms. For physical laboratory equipment such as autonomous surface vessels, Pelican cases, and sensor rigs, the chamfered perimeter and uniform stroke widths translate cleanly to vinyl decals and laser-etched plates. For browser favicons, GitHub organizations, and software badges, each icon is exported as a standalone 512-by-512 chamfered square tile across three complementary treatments, i.e., dark-tile two-tone, solid-color high-contrast, and white print-outline, as shown in Figure 7.

Finally, because the left edge and internal coordinates of the IMSEL wordmark remain stationary as the monolith expands, the architecture supports a natural kinematic intro sequence for laboratory videos and website headers. The accompanying animation begins on the unexpanded base monolith, expands smoothly rightward to introduce Maritime, and cycles through all seven research groups along a geometric acceleration curve. The seven high-contrast colored icon blocks then burst outward into a live elliptical orbit surrounding the centered IMSEL wordmark before spiraling inward over the top of the expanding plate, where they square off and converge directly into the four quadrants of the Core Lattice. Thus, the motion sequence visually summarizes the laboratory's mission, showing how disparate sensing, computational, and mechanical disciplines integrate into a single unified engineering system.

#figure(
  image("figures/icon-tiles-comparison.pdf", width: 100%),
  caption: [Complete set of standalone 512-by-512 chamfered square icon tiles across all three exported styles, i.e., dark-tile two-tone for dark UI and stickers, solid-color high-contrast for avatars and orbital motion graphics, and print-outline for matte paper documents.]
)

For public-facing digital accounts such as GitHub organizations, LinkedIn pages, YouTube channels, and laboratory websites, platform cropping masks introduce an additional geometric constraint. Uploading chamfered tiles directly causes circular masks on YouTube to clip the outer bevels and crowd the interior artwork. Here, we export two dedicated 1024-by-1024 square avatars built on a full-bleed obsidian canvas with approximately 18 to 21 percent outer safe-zone padding, as shown in Figure 8(a) and Figure 8(b). The pure IMSEL wordmark avatar prioritizes immediate name recognition on GitHub, LinkedIn, and YouTube profile headers, while the padded Core Lattice icon avatar preserves sharp legibility for browser favicons, compact repository badges, and small feed thumbnails where the laboratory name already appears adjacent to the mark. Finally, for wide presentation title slides and website hero sections with generous whitespace, Figure 8(c) provides a bilaterally symmetric static orbital lockup that surrounds the base IMSEL monolith with all seven high-contrast track tiles.

#figure(
  image("figures/social-and-orbit.pdf", width: 100%),
  caption: [Dedicated digital profile avatars and title-slide lockup. Both 1024-by-1024 avatars in (a) and (b) include circular safe-zone padding for YouTube, GitHub, LinkedIn, and browser favicons, while (c) pairs the base IMSEL monolith with all seven track tiles on a transparent widescreen canvas.]
)

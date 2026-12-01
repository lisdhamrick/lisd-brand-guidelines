import { useState } from "react"
import { ExampleLightbox } from "./ExampleLightbox"
import { Expand, Download } from "lucide-react"
import { assetPath } from "../../lib/assetPath"

type Diagram = {
  id: string
  file: string
  title: string
  description: string
  alt: string
  width: number
  height: number
}

const DIAGRAMS: Diagram[] = [
  {
    id: "horizontal-logo-space",
    file: "Horizontal Logo Spacing.svg",
    title: "Give the full logo room.",
    description: "X is the outside diameter of the Compass Rose’s ring. Keep X clear around the visual body: the lettering at the sides and the ring above and below. The points project into that space; don’t add another X beyond them.",
    alt: "Horizontal Leander ISD logo with protected space shown by diagonal hatching. X equals the ring’s outside diameter; the top and bottom spacing starts at the ring, not the projecting compass points.",
    width: 1600,
    height: 700,
  },
  {
    id: "compass-rose-space",
    file: "Compass Rose Standalone Spacing.svg",
    title: "Same Rose. Same X.",
    description: "For the Rose alone, X is still the ring’s full outside diameter. Measure X outward from the ring on every side. No logotype reference is needed. Keep other text, graphics and page edges outside the protected area.",
    alt: "Standalone Compass Rose with X measured outward from the ring on all four sides. Dashed guides and hatched corners show the protected area; the points project beyond the ring while staying inside that area.",
    width: 800,
    height: 700,
  },
  {
    id: "optical-alignment",
    file: "Optical Alighnment.svg",
    title: "Align the ring, not the compass points.",
    description: "Align the ring with the layout margin or neighboring text. The points will enter the margin, but every point must remain intact inside the page or trim edge.",
    alt: "Comparison of ring-aligned and point-aligned Compass Roses above the same text. Aligning the ring brings the optical edge to the margin; aligning the compass points makes the Rose look inset.",
    width: 1600,
    height: 700,
  },
  {
    id: "compass-rose-lighting",
    file: "Compass Rose Lighting.svg",
    title: "One light source. Always.",
    description: "The Compass Rose has a fixed lighting model. On its uppermost point, the left face is illuminated and the right face is shaded. This relationship is built into the approved artwork; it is not a shadow or effect to add. Never mirror, invert or rebuild the mark.",
    alt: "Enlarged Compass Rose with an upper-left hatched field and labeled leaders: the top point’s left face is illuminated, and its right face is shaded.",
    width: 1600,
    height: 700,
  },
  {
    id: "rose-light-background",
    file: "On Light Background.svg",
    title: "On light backgrounds.",
    description: "Use the light-background single-color Unigold export. The open faces let the light background complete the mark while preserving the top point’s illuminated left face.",
    alt: "Approved single-color Unigold Compass Rose on white, using the light-background artwork to preserve left-side illumination.",
    width: 800,
    height: 700,
  },
  {
    id: "rose-dark-background",
    file: "On Dark Background.svg",
    title: "On dark backgrounds.",
    description: "Use the dark-background single-color Unigold export. Its gold and open faces are intentionally different from the light-background version, keeping the same apparent light source.",
    alt: "Approved single-color Unigold Compass Rose on a dark field, using the distinct dark-background artwork to preserve left-side illumination.",
    width: 800,
    height: 700,
  },
]

export function LogoSpacing() {
  const [active, setActive] = useState<number | null>(null)
  const images = DIAGRAMS.map((diagram) => ({ ...diagram, src: assetPath(`examples/logo-spacing/${diagram.file}`) }))
  return (
    <div id="logo-spacing" className="mt-ds-2xl scroll-mt-24">
      <p className="type-label uppercase text-primary">Space, alignment & lighting</p>
      <h3 className="type-display mt-ds-sm text-[clamp(2.25rem,5vw,4rem)] uppercase text-foreground">Space to be recognized.</h3>
      <p className="type-body mt-ds-md max-w-4xl text-muted-foreground">Give the logo breathing room, then align it by what your eye sees. The Compass Rose’s ring anchors its visual weight; the points extend beyond it.</p>
      <p className="type-caption mt-ds-sm text-muted-foreground">Recommended clear space · X = the ring’s outside diameter</p>

      <div className="mt-ds-xl mx-auto grid max-w-[50rem] grid-cols-1 items-start gap-ds-lg sm:grid-cols-2">
        {DIAGRAMS.map(({ id, file, title, description, alt, width, height }, index) => {
          const src = assetPath(`examples/logo-spacing/${file}`)
          return (
            <figure key={id} id={id} className={`w-full scroll-mt-24 overflow-hidden rounded-sm border border-border bg-background ${width === 1600 ? "sm:col-span-2" : id === "compass-rose-space" ? "sm:col-span-2 sm:grid sm:grid-cols-2" : ""}`}>
              <button type="button" onClick={() => setActive(index)} aria-haspopup="dialog" aria-label={`Enlarge ${title} diagram`} className="flex w-full cursor-zoom-in items-center justify-center self-start bg-[#181818] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-secondary">
                <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" className="block h-auto w-full" />
              </button>
              <figcaption className={`flex flex-col items-start border-t border-border p-ds-lg sm:p-ds-xl ${id === "compass-rose-space" ? "sm:border-l sm:border-t-0" : ""}`}>
                <h4 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">{title}</h4>
                <p className="type-body mt-ds-sm max-w-4xl text-muted-foreground">{description}</p>
                {id === "compass-rose-lighting" && (
                  <p className="type-body mt-ds-md max-w-4xl text-muted-foreground">In the single-color Unigold artwork, the background completes the light and dark faces. The light- and dark-background files are deliberately different: choose the approved export for your background to preserve the same lighting.</p>
                )}
                <div className="mt-ds-lg flex flex-wrap gap-x-ds-lg gap-y-ds-sm font-label text-sm font-semibold text-primary">
                  <button type="button" onClick={() => setActive(index)} aria-haspopup="dialog" className="inline-flex items-center gap-ds-xs underline underline-offset-4" aria-label={`Enlarge ${title} diagram`}>View larger<Expand aria-hidden="true" className="h-4 w-4" /></button>
                  <a href={src} download className="inline-flex items-center gap-ds-xs underline underline-offset-4" aria-label={`Download ${title} diagram (SVG)`}><Download aria-hidden="true" className="h-4 w-4" />Download diagram (SVG)</a>
                </div>
              </figcaption>
            </figure>
          )
        })}
      </div>
      {active !== null && <ExampleLightbox images={images} index={active} onChange={setActive} onClose={() => setActive(null)} />}
    </div>
  )
}

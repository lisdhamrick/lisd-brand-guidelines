import { useState } from "react"
import { ExampleLightbox } from "./ExampleLightbox"
import { X } from "lucide-react"
import { assetPath } from "../../lib/assetPath"

const EXAMPLES = [
  ["stretch", "Don’t Stretch It", "Keep the original width-to-height proportions. Resize from a corner with proportions locked."],
  ["squash", "Don’t Squeeze it to Fit", "Choose the approved stacked logo for a narrow space instead of compressing the horizontal version."],
  ["rotate", "Keep it Upright", "Don’t tilt the logo or rotate the Compass Rose for decoration."],
  ["distort", "Don't Distort It", "Don’t skew, squeeze, or twist the wordmark. Keep the original proportions."],
  ["arch", "Don’t Bend It", "Keep the wordmark and Compass Rose straight. Don’t arch, curve, or warp the artwork."],
  ["distress", "Don’t Beat it Up", "Don’t add textures, scratches, or grunge effects. Keep the artwork clean and crisp."],
  ["dropshadow", "Don't Light It", "Don’t add drop shadows or shading. The artwork is not intended to be three-dimensional."],
  ["effects", "Skip the Special Effects", "Don’t add glows, bevels, metallic finishes or other dimensional treatments."],
  ["outline", "Don’t Trace or Outline It", "Keep the solid artwork intact. An outline changes the letterforms and the Compass Rose."],
  ["recolor", "Don’t Invent Colorways", "Use the supplied color versions. Campus or event colors don’t replace the district palette."],
  ["gradient", "Don’t Add Gradients", "The two gold values in the approved Rose are intentional flat colors, not an invitation to add a gradient."],
  ["blue-rose", "A Blue Rose is Still Wrong", "Even LISD Blue is not an approved Compass Rose color. Use the supplied gold, white or black artwork."],
  ["compression", "Don’t Recycle a Damaged Copy", "Skip screenshots, tiny web copies and compressed images. Start with a fresh PNG or SVG download."],
  ["badge", "Don’t Build a New Logo From It", "Don’t rearrange the elements or package them inside homemade badges, borders or decorative flourishes."],
] as const

const CURRENT_ARTWORK_EXAMPLES = [
  ["LISD-athletics-AI-generation.jpg", "Athletics Header", "Use the approved Athletics artwork. Don’t generate a new lockup by retyping Leander ISD and moving the Compass Rose."],
  ["LISD-ignite-AI-generation.png", "Ignite Graphic", "Use an approved Compass Rose color and file. Don’t let AI draw a blue replacement or rearrange the district mark."],
  ["fine-arts-AI-generation.jpeg", "Fine Arts Shirt", "Keep the Compass Rose intact on apparel. Don’t replace it with an illustrated star or blend it into decorative artwork."],
  ["retirement-AI-generation.jpeg", "Retirement Graphic", "Don’t generate a new LISD badge from the Compass Rose and initials. Use the approved lockup for the piece."],
] as const

const misuseImages = EXAMPLES.map(([id, title, description]) => ({
  src: assetPath(`examples/logo-misuse/${id}.svg`), title, description, alt: `Incorrect use: ${description}`,
}))
const currentArtworkImages = CURRENT_ARTWORK_EXAMPLES.map(([file, title, description]) => ({
  src: assetPath(`examples/logo-misuse/${file}`), title, description, alt: `Incorrect use: ${description}`,
}))
const images = [...misuseImages, ...currentArtworkImages]

export function LogoMisuse() {
  const [active, setActive] = useState<number | null>(null)

  const renderExamples = (examples: typeof images, startIndex: number, contain = false) => (
    <ul className="mt-ds-xl grid grid-cols-1 gap-ds-lg md:grid-cols-2 2xl:grid-cols-4">
      {examples.map(({ src, title, description, alt }, index) => (
        <li key={src} className="overflow-hidden rounded-lg border border-border bg-background">
          <button type="button" onClick={() => setActive(startIndex + index)} aria-haspopup="dialog" aria-label={`Enlarge incorrect example: ${title}`} className="group relative block w-full cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary">
            <img src={src} alt={alt} width={800} height={440} loading="lazy" className={contain ? "block aspect-[20/11] w-full bg-muted object-contain" : "block h-auto w-full"} />
          </button>
          <div className="border-t-4 border-destructive p-ds-lg">
            <h4 className="flex items-start gap-ds-sm font-heading text-xl font-bold text-foreground"><X aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-destructive" />{title}</h4>
            <p className="type-caption mt-ds-sm text-muted-foreground">{description}</p>
          </div>
        </li>
      ))}
    </ul>
  )

  return (
    <div id="logo-misuse" className="mt-ds-2xl scroll-mt-24">
      <p className="type-label uppercase text-primary">Protect the Identity</p>
      <h3 className="type-display mt-ds-sm text-[clamp(2.5rem,5vw,4rem)] uppercase text-foreground">Please Don’t</h3>
      <p className="type-body mt-ds-md max-w-3xl text-muted-foreground">Small changes add up to a different identity. These are deliberately incorrect examples, made from our official artwork to show what to avoid.</p>
      <p className="type-body mt-ds-sm text-muted-foreground">For the Compass Rose’s directional lighting and background-specific artwork, <a href="#compass-rose-lighting" className="font-semibold text-primary underline underline-offset-4">see the lighting model above</a>.</p>
      {renderExamples(misuseImages, 0)}
      <div className="mt-ds-lg rounded-lg border border-border bg-background p-ds-lg">
        <h4 className="type-heading text-foreground">Use the Current Artwork — Don’t Recreate It</h4>
        <p className="type-body mt-ds-sm max-w-4xl text-muted-foreground">Retire older Compass Rose files, even if they look familiar. Don’t substitute a similar star or compass, retype the wordmark in another font, or ask AI to redraw, embellish or “improve” the logo. Download the current approved files above.</p>
        {renderExamples(currentArtworkImages, misuseImages.length, true)}
      </div>
      {active !== null && <ExampleLightbox images={images} index={active} onChange={setActive} onClose={() => setActive(null)} />}
    </div>
  )
}

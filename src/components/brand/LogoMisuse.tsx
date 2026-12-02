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

const AI_EXAMPLES = [
  ["LISD-athletics-AI-generation.jpg", "Leander ISD Athletics header", "col-span-2 aspect-[4.4] sm:col-span-4"],
  ["LISD-ignite-AI-generation.png", "Ignite graphic with a blue compass", "col-span-2 aspect-[2.2]"],
  ["fine-arts-AI-generation.jpeg", "Fine Arts shirt with a decorative star", "aspect-square"],
  ["retirement-AI-generation.jpeg", "Retirement graphic with an LISD badge", "aspect-square"],
] as const

const misuseImages = EXAMPLES.map(([id, title, description]) => ({
  src: assetPath(`examples/logo-misuse/${id}.svg`), title, description, alt: `Incorrect use: ${description}`,
}))
const aiImages = AI_EXAMPLES.map(([file, description, tile]) => ({
  src: assetPath(`examples/logo-misuse/${file}`), title: "AI-generated logo misuse", description, alt: description, tile,
}))
const images = [...misuseImages, ...aiImages]

export function LogoMisuse() {
  const [active, setActive] = useState<number | null>(null)

  const renderExamples = () => (
    <ul className="mt-ds-xl grid grid-cols-1 gap-ds-lg md:grid-cols-2 2xl:grid-cols-4">
      {misuseImages.map(({ src, title, description, alt }, index) => (
        <li key={src} className="overflow-hidden rounded-lg border border-border bg-background">
          <button type="button" onClick={() => setActive(index)} aria-haspopup="dialog" aria-label={`Enlarge incorrect example: ${title}`} className="group relative block w-full cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary">
            <img src={src} alt={alt} width={800} height={440} loading="lazy" className="block h-auto w-full" />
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
      {renderExamples()}
      <div className="mt-ds-lg rounded-lg border border-border bg-background p-ds-lg">
        <h4 className="type-heading text-foreground">Use the Current Artwork — Don’t Recreate It</h4>
        <p className="type-body mt-ds-sm max-w-4xl text-muted-foreground">Retire older Compass Rose files, even if they look familiar. Don’t substitute a similar star or compass, retype the wordmark in another font, or ask AI to redraw, embellish or “improve” the logo. Download the current approved files above.</p>
        <p id="ai-logo-examples" className="type-label mt-ds-lg uppercase text-muted-foreground">AI-generated examples to avoid</p>
        <ul aria-labelledby="ai-logo-examples" className="mt-ds-sm grid grid-cols-2 gap-ds-sm sm:grid-cols-4">
          {aiImages.map(({ src, alt, tile }, index) => (
            <li key={src} className={`relative min-w-0 rounded-lg border border-border bg-muted ${tile}`}>
              <button type="button" onClick={() => setActive(misuseImages.length + index)} aria-haspopup="dialog" aria-label={`Enlarge AI-generated example to avoid: ${alt}`} className="absolute inset-0 block w-full cursor-zoom-in overflow-hidden rounded-[inherit] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary">
                <img src={src} alt={alt} loading="lazy" className="block h-full w-full object-contain" />
                <span aria-hidden="true" className="absolute bottom-2 right-2 grid size-7 place-items-center rounded-full bg-destructive text-white shadow-sm">
                  <X className="size-4" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      {active !== null && <ExampleLightbox images={images} index={active} onChange={setActive} onClose={() => setActive(null)} />}
    </div>
  )
}

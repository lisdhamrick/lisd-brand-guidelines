import { useEffect, useId, useRef } from "react"
import { SvgDiagram } from "./SvgDiagram"
import { ChevronLeft, ChevronRight, X } from "lucide-react"

export type ExampleImage = { src: string; title: string; description: string; alt: string; file?: string }

export function ExampleLightbox({ images, index, onChange, onClose }: {
  images: ExampleImage[]
  index: number
  onChange: (index: number) => void
  onClose: () => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const descriptionId = useId()
  const image = images[index]

  useEffect(() => {
    const modal = dialog.current!
    const trigger = document.activeElement as HTMLElement | null
    const { overflow, paddingRight } = document.body.style
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    document.body.style.paddingRight = `${parseFloat(getComputedStyle(document.body).paddingRight) + scrollbar}px`
    document.body.style.overflow = "hidden"
    modal.showModal()
    return () => {
      modal.close()
      document.body.style.overflow = overflow
      document.body.style.paddingRight = paddingRight
      trigger?.focus({ preventScroll: true })
    }
  }, [])

  const previous = () => onChange((index - 1 + images.length) % images.length)
  const next = () => onChange((index + 1) % images.length)
  const control = "inline-flex h-11 min-w-11 shrink-0 items-center justify-center rounded-sm border border-white/40 px-3 text-white hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"

  return (
    <dialog ref={dialog} aria-labelledby={titleId} aria-describedby={descriptionId}
      className="fixed inset-0 m-auto h-dvh max-h-none w-full max-w-none overflow-hidden bg-black p-0 text-white backdrop:bg-black/85"
      onCancel={(event) => { event.preventDefault(); onClose() }}
      onKeyDown={(event) => { if (event.key === "ArrowLeft") { event.preventDefault(); previous() } if (event.key === "ArrowRight") { event.preventDefault(); next() } }}>
      <div className="grid h-full min-h-0 grid-rows-[auto_minmax(0,1fr)_auto_auto]">
      <div className="flex items-start justify-between gap-ds-md px-ds-md py-ds-sm">
        <div className="min-w-0">
          <p className="font-label text-xs uppercase tracking-widest text-white/70">{index + 1} / {images.length}</p>
          <h3 id={titleId} className="mt-ds-xs font-heading text-xl font-bold sm:text-2xl">{image.title}</h3>
        </div>
        <button type="button" autoFocus onClick={onClose} aria-label="Close image viewer" className={control}><X aria-hidden="true" className="h-5 w-5" /></button>
      </div>
      <div key={image.src} tabIndex={0} aria-label="Example artwork" className="min-h-0 overflow-y-auto">
        {image.file ? <SvgDiagram file={image.file} alt={image.alt} className="min-h-px [&>svg]:h-auto!" /> : <img src={image.src} alt={image.alt} className="block h-auto w-full" />}
      </div>
      <p id={descriptionId} tabIndex={0} className="type-body max-h-[20dvh] overflow-y-auto px-ds-md py-ds-sm text-white/85">{image.description}</p>
      <div className="flex justify-end gap-ds-sm border-t border-white/20 px-ds-md py-ds-sm">
          <button type="button" onClick={previous} aria-label="Previous example" className={control}><ChevronLeft aria-hidden="true" className="h-5 w-5" /></button>
          <button type="button" onClick={next} aria-label="Next example" className={control}><ChevronRight aria-hidden="true" className="h-5 w-5" /></button>
      </div>
      </div>
    </dialog>
  )
}

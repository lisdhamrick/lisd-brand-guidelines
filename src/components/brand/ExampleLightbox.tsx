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
      className="fixed inset-0 m-auto h-[calc(100dvh-1.5rem)] max-h-none w-[calc(100%-1.5rem)] max-w-none overflow-hidden rounded-lg bg-black p-3 text-white shadow-2xl backdrop:bg-black/85 sm:h-[calc(100dvh-3rem)] sm:w-[calc(100%-3rem)] sm:p-5"
      onCancel={(event) => { event.preventDefault(); onClose() }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return
        const bounds = event.currentTarget.getBoundingClientRect()
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) onClose()
      }}
      onKeyDown={(event) => { if (event.key === "ArrowLeft") { event.preventDefault(); previous() } if (event.key === "ArrowRight") { event.preventDefault(); next() } }}>
      <div className="grid h-full min-h-0 grid-rows-[auto_minmax(0,1fr)_auto] gap-3 sm:gap-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="font-label text-xs uppercase tracking-widest">{index + 1} / {images.length}</p>
            <h3 id={titleId} className="mt-ds-xs font-heading text-xl font-bold sm:text-2xl">{image.title}</h3>
          </div>
          <button type="button" autoFocus onClick={onClose} aria-label="Close image viewer" className={control}><X aria-hidden="true" className="h-5 w-5" /></button>
        </div>
        <div key={image.src} className="min-h-0 min-w-0">
          {image.file ? <SvgDiagram file={image.file} alt={image.alt} className="h-full" /> : <img src={image.src} alt={image.alt} className="block h-full w-full object-contain" />}
        </div>
        <div className="grid grid-cols-1 items-end gap-3 border-t border-white/20 pt-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-5">
          <p id={descriptionId} className="font-body text-sm leading-snug sm:text-base">{image.description}</p>
          <div className="flex justify-end gap-ds-sm">
            <button type="button" onClick={previous} aria-label="Previous example" className={control}><ChevronLeft aria-hidden="true" className="h-5 w-5" /></button>
            <button type="button" onClick={next} aria-label="Next example" className={control}><ChevronRight aria-hidden="true" className="h-5 w-5" /></button>
          </div>
        </div>
      </div>
    </dialog>
  )
}

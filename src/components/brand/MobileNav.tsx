import { useEffect, useRef, useState } from "react"
import { ChevronDown, X } from "lucide-react"
import { SECTIONS, sectionNumber } from "./sections"
import { Wordmark } from "./Wordmark"

/** Mobile masthead and scroll-aware section navigation. */
export function MobileNav() {
  const [active, setActive] = useState<string>("intro")
  const [progress, setProgress] = useState(0)
  const [open, setOpen] = useState(false)
  const [visible, setVisible] = useState(false)
  const mastheadRef = useRef<HTMLElement>(null)
  const selectorRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] },
    )
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    })

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const scrollY = Math.max(0, Math.min(max, window.scrollY))
      setProgress(max > 0 ? scrollY / max : 0)
      const masthead = mastheadRef.current?.getBoundingClientRect()
      const pastMasthead = Boolean(masthead && masthead.height > 0 && masthead.bottom <= 0)
      setVisible(pastMasthead)
      if (!pastMasthead) setOpen(false)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false)
        buttonRef.current?.focus({ preventScroll: true })
      }
    }
    const onOutsidePress = (e: PointerEvent) => {
      if (e.target instanceof Node && !selectorRef.current?.contains(e.target)) setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    document.addEventListener("pointerdown", onOutsidePress)
    return () => {
      window.removeEventListener("keydown", onKey)
      document.removeEventListener("pointerdown", onOutsidePress)
    }
  }, [open])

  const jumpTo = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = document.getElementById(id)
    if (!el) return
    e.preventDefault()
    setOpen(false)
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
    if (id === "intro") window.scrollTo({ top: 0, behavior })
    else el.scrollIntoView({ behavior })
    history.replaceState(null, "", `#${id}`)
  }

  const showSelector = visible || open
  const current = SECTIONS.find((s) => s.id === active) ?? SECTIONS[0]
  const currentIndex = SECTIONS.findIndex((s) => s.id === current.id)

  return (
    <>
      <header ref={mastheadRef} className="border-b border-border bg-background px-ds-md py-4 lg:hidden" data-oid="f3964978c7">
        <a href="#intro" onClick={jumpTo("intro")} className="mx-auto flex max-w-lg items-center gap-3" aria-label="Leander ISD Brand Guidelines" data-oid="998f45642a">
          <div className="w-28 min-w-0 shrink sm:w-36">
            <Wordmark className="h-auto! w-full!" />
          </div>
          <span className="type-label shrink-0 whitespace-nowrap uppercase text-muted-foreground">Brand Guidelines</span>
        </a>
      </header>

      <div className="pointer-events-none sticky top-[calc(1rem+env(safe-area-inset-top,0px))] z-50 h-0 lg:hidden">
        <div
          ref={selectorRef}
          aria-hidden={!showSelector}
          className={`relative isolate mx-auto w-[calc(100%-2rem)] max-w-lg transition-[translate,opacity,visibility] duration-200 motion-reduce:transition-none ${showSelector ? "visible translate-y-0 opacity-100" : "invisible translate-y-2 opacity-0"}`}
        >
          <div className={`relative isolate overflow-hidden rounded-t-lg bg-primary shadow-[0_6px_20px_rgb(0_0_0/0.32)] ${showSelector ? "pointer-events-auto" : ""} ${open ? "" : "rounded-b-lg"}`}>
            <button
              ref={buttonRef}
              type="button"
              tabIndex={showSelector ? 0 : -1}
              aria-hidden={!showSelector}
              aria-expanded={open}
              aria-controls="mobile-section-menu"
              onClick={() => setOpen((value) => !value)}
              className="flex min-h-12 w-full items-center gap-3 px-4 py-3 text-primary-foreground focus-visible:outline focus-visible:-outline-offset-4 focus-visible:outline-secondary"
            >
              <span className="type-caption shrink-0 tabular-nums text-secondary">{current.number}/{sectionNumber(SECTIONS.length - 1)}</span>
              <span className="min-w-0 flex-1 text-left font-heading text-base font-bold">{current.label}</span>
              {open ? <X className="size-4 shrink-0" aria-hidden="true" /> : <ChevronDown className="size-4 shrink-0" aria-hidden="true" />}
            </button>
            <div className="h-1 bg-black/20" role="progressbar" aria-label="Reading progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}>
              <div className="h-full bg-secondary transition-[width] duration-150 motion-reduce:transition-none" style={{ width: `${progress * 100}%` }} />
            </div>
          </div>

          <nav
            id="mobile-section-menu"
            aria-label="Guideline sections"
            aria-hidden={!open}
            className={`absolute inset-x-0 top-full -z-10 grid rounded-b-lg bg-primary shadow-lg transition-[grid-template-rows,opacity] duration-200 motion-reduce:transition-none ${open ? "pointer-events-auto grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
          >
            <div className="min-h-0 overflow-hidden">
              <div className="max-h-[65dvh] overflow-y-auto px-4 pb-2">
                <ul className="flex flex-col divide-y divide-primary-foreground/15" data-oid="bc090c7a34">
                  {SECTIONS.map((s, index) => (
                    <li key={s.id} data-oid="72f1e09c1a" data-oid-shared="true" data-oid-instance-targetable="true">
                      <a
                        href={`#${s.id}`}
                        data-index={index}
                        onClick={jumpTo(s.id)}
                        tabIndex={open ? 0 : -1}
                        aria-current={active === s.id ? "true" : undefined}
                        className="flex items-center gap-ds-md px-ds-sm py-ds-md font-heading text-[1.125rem] font-bold text-primary-foreground transition-colors hover:text-secondary aria-[current=true]:text-secondary" data-oid="823f2a4fdd" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false" data-oid-text-source="element:span|expression:b66d107c5223|expression:8a0cb4bd42f2"
                      >
                        <span className="type-caption tabular-nums text-primary-foreground/60" data-oid="552da9a4ed" data-oid-shared="true" data-oid-instance-targetable="true">{s.number}</span>
                        {s.label}
                        {index < currentIndex && <span className="type-caption ml-auto uppercase text-primary-foreground/50" data-oid="3eabce4bc6" data-oid-shared="true">Read</span>}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </>
  )
}

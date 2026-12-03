import { useId } from "react"
import { useEffect, useRef, useState } from "react"
import { assetPath } from "../../lib/assetPath"

// Load only these trusted, build-time exports as they approach the viewport.
// Keep the source files unchanged for downloading; isolate IDs for repeated instances.
const ARTWORK: Record<string, { load: () => Promise<{ default: string }> }> = {
  "Horizontal Logo Spacing.svg": { load: () => import("../../../public/examples/logo-spacing/Horizontal Logo Spacing.svg?raw") },
  "Compass Rose Standalone Spacing.svg": { load: () => import("../../../public/examples/logo-spacing/Compass Rose Standalone Spacing.svg?raw") },
  "Optical Alighnment.svg": { load: () => import("../../../public/examples/logo-spacing/Optical Alighnment.svg?raw") },
  "Compass Rose Lighting.svg": { load: () => import("../../../public/examples/logo-spacing/Compass Rose Lighting.svg?raw") },
  "On Light Background.svg": { load: () => import("../../../public/examples/logo-spacing/On Light Background.svg?raw") },
  "On Dark Background.svg": { load: () => import("../../../public/examples/logo-spacing/On Dark Background.svg?raw") },
}

export function SvgDiagram({ file, alt, className = "", aspectRatio }: { file: string; alt: string; className?: string; aspectRatio?: number }) {
  const prefix = useId().replace(/:/g, "")
  const artwork = ARTWORK[file]
  const root = useRef<HTMLSpanElement>(null)
  const [source, setSource] = useState("")
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    let cancelled = false
    setSource("")
    setFailed(false)
    const load = () => artwork.load().then(({ default: markup }) => { if (!cancelled) setSource(markup) }).catch(() => { if (!cancelled) setFailed(true) })
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { observer.disconnect(); void load() } }, { rootMargin: "300px" })
    if (root.current) observer.observe(root.current)
    else void load()
    return () => { cancelled = true; observer.disconnect() }
  }, [artwork])
  const markup = source
    .replace(/id="([^"]+)"/g, (_, id) => `id="${prefix}-${id}"`)
    .replace(/url\(#([^)]+)\)/g, (_, id) => `url(#${prefix}-${id})`)
    .replace(/href="#([^"]+)"/g, (_, id) => `href="#${prefix}-${id}"`)
    .replace("<svg ", '<svg aria-hidden="true" focusable="false" ')
  if (failed) return <img src={assetPath(`examples/logo-spacing/${file}`)} alt={alt} className={`block w-full object-contain ${className}`} />
  return <span ref={root} role="img" aria-label={alt} style={{ aspectRatio }} className={`block w-full [&>svg]:block [&>svg]:h-full [&>svg]:w-full [&_text]:[font-family:futura-pt,sans-serif] ${className}`} dangerouslySetInnerHTML={{ __html: markup }} />
}

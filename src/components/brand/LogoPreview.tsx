import { assetPath } from "../../lib/assetPath"

export type LogoConfiguration = "horizontal" | "stacked" | "abbreviated" | "tagline" | "rose"

// Ryan's horizontal spacing diagram measures X at 153 units against the
// unchanged 1005 × 238 logo. The ring is centered at y=119; tips are not
// the clear-space boundary. Use the same Rose scale for every lockup.
const X = 153
const R = X / 2
const ROSE_X = X * 576 / 238
const GEOMETRY = {
  horizontal: { width: 1005, height: 238, left: 0, right: 1005, top: 119 - R, bottom: 119 + R, space: X },
  stacked: { width: 406, height: 351, left: 0, right: 406, top: 119 - R, bottom: 351, space: X },
  abbreviated: { width: 494, height: 238, left: 0, right: 375 + R, top: 119 - R, bottom: 119 + R, space: X },
  tagline: { width: 1005, height: 238, left: 0, right: 1005, top: 119 - R, bottom: 207, space: X },
  rose: { width: 576, height: 576, left: 288 - ROSE_X / 2, right: 288 + ROSE_X / 2, top: 288 - ROSE_X / 2, bottom: 288 + ROSE_X / 2, space: ROSE_X },
} satisfies Record<LogoConfiguration, object>

export function LogoPreview({ file, alt, configuration, className = "" }: { file: string; alt: string; configuration: LogoConfiguration; className?: string }) {
  const g = GEOMETRY[configuration]
  const frameWidth = g.right - g.left + 2 * g.space
  const frameHeight = g.bottom - g.top + 2 * g.space
  return (
    <div data-logo-preview={configuration} className={`relative w-full ${className}`} style={{ aspectRatio: `${frameWidth} / ${frameHeight}` }}>
      <img src={assetPath(file)} alt={alt} draggable={false} className="absolute block h-auto select-none" style={{
        width: `${g.width / frameWidth * 100}%`,
        left: `${(g.space - g.left) / frameWidth * 100}%`,
        top: `${(g.space - g.top) / frameHeight * 100}%`,
      }} />
    </div>
  )
}

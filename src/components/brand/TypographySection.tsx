import { useState } from "react"

type Style = "display" | "heading" | "body" | "label"

const STYLE_META: Record<Style, { className: string; font: string }> = {
  display: { className: "type-display uppercase", font: "Futura PT Bold" },
  heading: { className: "type-heading", font: "Futura PT Bold" },
  body: { className: "type-body", font: "Noto Serif Regular" },
  label: { className: "type-label uppercase", font: "Futura PT Heavy" },
}

export function TypographySection() {
  const [text, setText] = useState("For Every Student. Always.")
  const [size, setSize] = useState(72)
  const [style, setStyle] = useState<Style>("display")

  return (
    <section id="typography" className="relative overflow-hidden bg-foreground px-ds-md sm:px-ds-xl py-ds-3xl text-background xl:px-ds-3xl" data-oid="2e130460f6" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="relative" data-oid="d261227a0a">
        <p className="type-label uppercase text-secondary" data-oid="a9652e37e2">05 — Typography</p>
        <h2 className="type-display mt-ds-md text-[clamp(2.25rem,8vw,4rem)] lg:text-[4rem] uppercase" data-oid="46d91b560d">Bold Headings &amp; Clear Paragraphs</h2>
        <p className="type-body mt-ds-md max-w-2xl text-background" data-oid="c63e786ae9">
          Heavy geometric headlines give us a clear and confident voice. A warm serif font keeps longer reading friendly for families. In print, use Futura PT and Noto Serif; when those fonts are unavailable in Google Workspace or other digital tools, use the approved equivalents below.
        </p>

        <div className="mt-ds-2xl grid grid-cols-1 gap-ds-lg xl:grid-cols-2 xl:gap-y-0" data-oid="91c623d38a">
          <div className="rounded-lg bg-background/5 p-ds-md sm:p-ds-xl xl:row-span-6 xl:grid xl:grid-rows-subgrid" data-oid="3cae886adf">
            <p className="type-label uppercase text-secondary" data-oid="9d701e917c">Headlines</p>
            <p className="mt-ds-md font-display text-[clamp(5rem,18vw,9rem)] lg:text-[9rem] font-bold leading-none! tracking-[-0.04em] xl:self-baseline" data-oid="c37192f2bd">Aa</p>
            <h3 className="type-heading mt-ds-md" data-oid="d43e1cd7ed">Futura PT Bold</h3>
            <p className="type-caption mt-ds-xs text-background" data-oid="f426fa7d38">Google Workspace: Geologica ExtraBold</p>
            <p className="mt-ds-lg font-display text-[1.5rem] font-bold tracking-[0.04em] text-balance xl:self-baseline" data-oid="e80ca4f947">ABCDE<wbr />FGHIJ<wbr />KLMNO<wbr />PQRST<wbr />UVWXYZ</p>
            <p className="mt-ds-xs font-display text-[1.5rem] font-bold tracking-[0.04em] xl:self-baseline">0123456789</p>
          </div>
          <div className="rounded-lg bg-background/5 p-ds-md sm:p-ds-xl xl:row-span-6 xl:grid xl:grid-rows-subgrid" data-oid="d80f4d5b83">
            <p className="type-label uppercase text-secondary" data-oid="5e81f5b22f">Body Copy</p>
            <p className="mt-ds-md font-body text-[clamp(5rem,18vw,9rem)] lg:text-[9rem] leading-none xl:self-baseline" data-oid="e86e321df7">Aa</p>
            <h3 className="type-heading mt-ds-md" data-oid="b03b26699c">Noto Serif</h3>
            <p className="type-caption mt-ds-xs text-background" data-oid="4d2daf102b">Google Workspace: Noto Serif Telugu</p>
            <p className="mt-ds-lg font-body text-[1.5rem] text-balance xl:self-baseline" data-oid="c8588b8bb7">abcde<wbr />fghij<wbr />klmno<wbr />pqrst<wbr />uvwxyz</p>
            <p className="mt-ds-xs font-body text-[1.5rem] xl:self-baseline">0123456789</p>
          </div>
        </div>

        <div className="mt-ds-lg grid grid-cols-1 gap-ds-md md:grid-cols-2">
          <div className="rounded-lg bg-background/5 p-ds-lg">
            <p className="type-label uppercase text-secondary">Canva</p>
            <p className="type-body mt-ds-sm text-background">Use Futura ExtraBold for the closest match to Futura PT Bold. Noto Serif is available through the district Canva Brand Kit.</p>
          </div>
          <div className="rounded-lg bg-background/5 p-ds-lg">
            <p className="type-label uppercase text-secondary">Capitalization</p>
            <p className="type-body mt-ds-sm text-background">All caps may be used for short editorial headlines. Keep body copy and longer subheads in sentence case.</p>
          </div>
        </div>

        <div className="mt-ds-2xl rounded-lg bg-background p-ds-md sm:p-ds-xl text-foreground" data-oid="82d3114884">
          <div className="flex flex-wrap items-end gap-ds-lg" data-oid="db22c7d11a">
            <div className="ds-field w-full min-w-0 sm:w-auto sm:flex-1 lg:min-w-[18rem]" data-oid="bc417b69d4">
              <label htmlFor="type-tester" className="ds-field-label uppercase" data-oid="4f083d870f">Type Tester</label>
              <input id="type-tester" className="ds-input" value={text} onChange={(e) => setText(e.target.value)} placeholder="Type a headline…" data-oid="0e4c574764" />
            </div>
            <div className="ds-field w-full sm:w-56" data-oid="31a579be43">
              <label htmlFor="type-size" className="ds-field-label uppercase" data-oid="6f9d2fe48c" data-oid-text-editable="false" data-oid-text-source="text|expression:89368e1d6801|text">Size · {size}px</label>
              <input id="type-size" type="range" min={12} max={160} value={size} onChange={(e) => setSize(Number(e.target.value))} className="h-[42px] accent-primary" data-oid="6ce42d3de6" />
            </div>
            <div className="ds-tabs" data-oid="3a351d49f9">
              <div className="ds-tab-list max-lg:flex-wrap" role="tablist" aria-label="Type style" data-oid="475d18dc1b">
                <button type="button" role="tab" className="ds-tab uppercase" aria-selected={style === "display"} onClick={() => { setStyle("display"); setSize(72) }} data-oid="60e42e499f">Display</button>
                <button type="button" role="tab" className="ds-tab uppercase" aria-selected={style === "heading"} onClick={() => { setStyle("heading"); setSize(32) }} data-oid="0dc78e48b7">Heading</button>
                <button type="button" role="tab" className="ds-tab uppercase" aria-selected={style === "body"} onClick={() => { setStyle("body"); setSize(18) }} data-oid="9795d8d95c">Body</button>
                <button type="button" role="tab" className="ds-tab uppercase" aria-selected={style === "label"} onClick={() => { setStyle("label"); setSize(13) }} data-oid="806697ca23">Label</button>
              </div>
            </div>
          </div>
          <div className="mt-ds-xl min-h-[12rem] overflow-hidden border-t border-border pt-ds-xl" data-oid="1933e9a1fd">
            <p className={`${STYLE_META[style].className} break-words max-lg:[overflow-wrap:anywhere] text-primary`} style={{ fontSize: `${size}px` }} data-oid="bdc2468b0b" data-oid-style-dynamic="fontSize" data-oid-classname-dynamic="true">
              {text || "Type a headline…"}
            </p>
          </div>
          <p className="type-caption mt-ds-lg text-foreground" data-oid="dbbfeb1143" data-oid-text-editable="false" data-oid-text-source="text|expression:cabca7caeae8|text|expression:1ec57a24652f">
            {STYLE_META[style].font}
          </p>
        </div>

        <div className="mt-ds-2xl" data-oid="ad9eb4535c">
          <h3 className="type-heading" data-oid="f628d657c2">Type scale</h3>
          <div className="mt-ds-lg divide-y divide-background/15 border-y border-background/15" data-oid="1cc11745c9">
            <div className="grid grid-cols-1 gap-ds-xs md:grid-cols-12 md:items-baseline md:gap-ds-md py-ds-lg" data-oid="1df865a8d5">
              <p className="type-label md:col-span-2 uppercase text-secondary" data-oid="8575779e97">Display</p>
              <p className="type-display md:col-span-10 max-lg:text-[clamp(2rem,7vw,5rem)] uppercase" data-oid="15a097c888">For Every Student. Always.</p>
            </div>
            <div className="grid grid-cols-1 gap-ds-xs md:grid-cols-12 md:items-baseline md:gap-ds-md py-ds-lg" data-oid="3c95d87001">
              <p className="type-label md:col-span-2 uppercase text-secondary" data-oid="aa230b0a2c">Heading</p>
              <p className="type-heading md:col-span-10" data-oid="4a36be36fb">Critical and Creative Thinkers</p>
            </div>
            <div className="grid grid-cols-1 gap-ds-xs md:grid-cols-12 md:items-baseline md:gap-ds-md py-ds-lg" data-oid="8b48c1a5de">
              <p className="type-label md:col-span-2 uppercase text-secondary" data-oid="aa65271ae0">Body</p>
              <p className="type-body md:col-span-10" data-oid="df73af8252">Skilled Communicators and Collaborators</p>
            </div>
            <div className="grid grid-cols-1 gap-ds-xs md:grid-cols-12 md:items-baseline md:gap-ds-md py-ds-lg" data-oid="c9097ab7a3">
              <p className="type-label md:col-span-2 uppercase text-secondary" data-oid="16e4237bc7">Label</p>
              <p className="type-label md:col-span-10 uppercase" data-oid="3894a7fcb6">Athletics · Fine Arts · Academics</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

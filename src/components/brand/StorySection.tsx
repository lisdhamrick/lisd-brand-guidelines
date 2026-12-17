import { assetPath } from "../../lib/assetPath"

export function StorySection() {
  return (
    <section id="story" className="relative scroll-mt-0 border-b border-border bg-background px-ds-md py-ds-3xl sm:px-ds-xl xl:px-ds-3xl" data-oid="53361f3264" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="grid items-start gap-y-ds-xl xl:grid-cols-2 xl:grid-rows-[auto_1fr] xl:gap-x-ds-2xl" data-oid="fe705d94ae">
        <div className="min-w-0 xl:col-start-1 xl:row-start-1" data-oid="ccc49b843d">
          <p className="type-label uppercase text-primary" data-oid="705f861120">02 — Our Story</p>
          <h2 className="type-display mt-ds-md text-[clamp(2.5rem,6vw,4rem)] uppercase text-foreground" data-oid="2d95ead4b8">Why the Brand Matters</h2>
          {/*}<div className="mt-ds-sm h-2 w-100% bg-secondary" data-oid="0b595b4a06" />{*/}
        </div>
        <img
          src={assetPath("mercury-attachments/Begin Site on Mac.jpeg")}
          alt="The Leander ISD Begin website displayed on a MacBook"
          width={2336}
          height={1752}
          loading="lazy"
          className="h-auto w-full rounded-lg xl:col-start-2 xl:row-span-2 xl:row-start-1 xl:self-center"
        />
        <div className="min-w-0 max-w-[58ch] font-body text-body xl:col-start-1 xl:row-start-2" data-oid="f4ec57ca93">
          <p className="type-italic text-[2rem] leading-none tracking-[-0.02em] text-primary" data-oid="a558ec511c">
            Leander ISD serves many distinct communities, united by one shared commitment: knowing and appreciating each student.
          </p>
          <p className="type-body mt-ds-lg text-foreground" data-oid="bce5f0f82e">
            Our identity helps those communities recognize us as one district, clear in its purpose, consistent in its presence and focused on meaningful learning for every student.
          </p>
          <p className="type-body mt-ds-lg text-foreground">
            Given that profoundly important function, it's crucial that we protect the brand and use it consistently. These standards are designed to help us do that, and in cases where the right solution isn't clear, the School & Community Relations team is responsible for all determinations and available to help find or create the right solution.
          </p>
        </div>
      </div>

      {/*}<div className="mt-ds-3xl grid grid-cols-1 md:grid-cols-3" data-oid="bfd4e912ba">
        <div className="border-border py-ds-xl md:border-r md:pr-ds-xl" data-oid="a5beedf9b3">
          <p className="font-label text-[4.5rem] font-extrabold leading-none text-secondary" data-oid="4612c0589e">01</p>
          <h3 className="type-heading mt-ds-md text-foreground" data-oid="83aec6b742">For Every Student</h3>
          <p className="type-body mt-ds-sm text-foreground" data-oid="a95c000863">Each student is at the heart of our decisions, communications and design.</p>
        </div>
        <div className="border-border py-ds-xl md:border-r md:px-ds-xl" data-oid="265ac55904">
          <p className="font-label text-[4.5rem] font-extrabold leading-none text-secondary" data-oid="ffc488612a">02</p>
          <h3 className="type-heading mt-ds-md text-foreground" data-oid="05d6e94a81">One District, Many Communities</h3>
          <p className="type-body mt-ds-sm text-foreground" data-oid="90cfdf26cd">Every campus has its own character. The district identity connects them through a shared purpose.</p>
        </div>
        <div className="py-ds-xl md:pl-ds-xl" data-oid="49cba658b5">
          <p className="font-label text-[4.5rem] font-extrabold leading-none text-secondary" data-oid="943139d159">03</p>
          <h3 className="type-heading mt-ds-md text-foreground" data-oid="a9ce3a5010">Clear, Human and Useful</h3>
          <p className="type-body mt-ds-sm text-foreground" data-oid="c21afffcd3">We respect people&apos;s time, make information easy to understand and help families know what comes next.</p>
        </div>
      </div>{*/}
    </section>
  )
}

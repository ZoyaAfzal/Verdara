import { site, services } from "@/lib/siteConfig";
import { Leaf } from "../ui/Leaf";

export function Footer() {
  return (
    <footer className="bg-[oklch(0.18_0.02_140)] text-cream/85 pt-20 px-6">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid md:grid-cols-12 gap-10 pb-14 border-b border-cream/10">
          <div className="md:col-span-7">
            <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-sage mb-4">
              ◦ Newsletter
            </div>
            <h3 className="font-display italic text-4xl md:text-5xl text-cream">
              Get garden tips & seasonal updates.
            </h3>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-8 flex flex-wrap gap-3 max-w-xl"
            >
              <input
                type="email"
                placeholder="you@garden.com"
                className="flex-1 min-w-[220px] bg-transparent border-b border-cream/30 px-2 py-3 text-cream placeholder:text-cream/40 focus:outline-none focus:border-cream"
              />
              <button className="rounded-full bg-cream text-forest px-6 py-3 text-sm hover:bg-warm transition-colors">
                Submit
              </button>
            </form>
          </div>
          <div className="md:col-span-4 md:col-start-9 rounded-2xl border border-cream/15 p-6 self-start">
            <div className="font-display text-4xl text-cream">4.9/5</div>
            <div className="text-warm tracking-widest mt-1">★★★★★</div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-cream/60 mt-3">
              Based on 24 verified reviews
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-12 gap-10 py-16">
          <div className="md:col-span-3 flex items-start gap-3">
            <Leaf className="w-7 h-7 text-sage" />
            <div>
              <div className="font-display text-3xl text-cream">{site.brand}</div>
              <p className="text-sm text-cream/60 mt-3 max-w-xs">
                A landscape & garden studio shaping outdoor spaces along the
                California coast.
              </p>
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="font-mono text-[10px] uppercase tracking-widest text-cream/40 mb-4">
              Quick links
            </div>
            <ul className="space-y-2.5 text-sm">
              {["Home", "About us", "Services", "Projects", "Journal", "Contact", "Licenses"].map(
                (l) => (
                  <li key={l}>
                    <a href="#" className="hover:text-cream transition-colors">
                      {l}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="font-mono text-[10px] uppercase tracking-widest text-cream/40 mb-4">
              Services
            </div>
            <ul className="space-y-2.5 text-sm">
              {services.map((s) => (
                <li key={s.title}>
                  <a href="#services" className="hover:text-cream transition-colors">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="font-mono text-[10px] uppercase tracking-widest text-cream/40 mb-4">
              Contact
            </div>
            <ul className="space-y-2.5 text-sm text-cream/75">
              <li>{site.address}</li>
              <li>{site.hours}</li>
              <li>{site.email}</li>
            </ul>
            <div className="flex gap-2 mt-5">
              {site.socials.map((s) => (
                <a
                  key={s}
                  href="#"
                  className="text-[10px] font-mono uppercase tracking-widest px-3 py-1.5 rounded-full border border-cream/25 hover:bg-cream hover:text-forest transition-colors"
                >
                  {s.slice(0, 2)}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-cream/10 py-8 flex flex-wrap items-center justify-end text-xs text-cream/50 font-mono uppercase tracking-widest gap-4">
          <a href="https://axistechgroup.com/" target="_blank" rel="noopener noreferrer" className="hover:text-sage transition-colors">
            Powered by AxisTechGroup
          </a>
        </div>
      </div>
    </footer>
  );
}

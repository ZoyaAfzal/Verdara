import { partners } from "@/lib/siteConfig";

const items = [
  "Garden Design",
  "Planting",
  "Landscape Planning",
  "Irrigation",
  "Sustainable Gardening",
  "Outdoor Lighting",
];

const avatars = [
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
];

export function MarqueeStrip() {
  return (
    <section className="bg-cream-light py-16 md:py-20 px-6 overflow-hidden">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid md:grid-cols-12 gap-10 items-center mb-12">
          <div className="md:col-span-6 flex items-center gap-5">
            <div className="flex -space-x-3">
              {avatars.map((a, i) => (
                <div
                  key={i}
                  className="w-11 h-11 rounded-full bg-cover bg-center ring-2 ring-cream-light"
                  style={{ backgroundImage: `url(${a})` }}
                />
              ))}
            </div>
            <div className="font-serif italic text-xl text-ink/80 max-w-xs">
              Your partner in growing beautiful gardens.
            </div>
          </div>

          <div className="md:col-span-3 grid grid-cols-3 gap-4 opacity-70">
            {partners.slice(0, 6).map((p) => (
              <div
                key={p}
                className="font-serif italic text-ink/70 text-sm text-center border-t border-ink/15 pt-2"
              >
                {p}
              </div>
            ))}
          </div>

          <div className="md:col-span-3 rounded-2xl bg-cream p-5 shadow-sm border border-ink/5">
            <div className="font-display text-3xl text-forest">4.9/5</div>
            <div className="text-warm tracking-widest mt-1">★★★★★</div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-ink/60 mt-2">
              24 verified reviews
            </div>
          </div>
        </div>
      </div>

      <div className="relative whitespace-nowrap">
        <div className="marquee inline-flex gap-12 font-display italic text-6xl md:text-8xl text-forest/90">
          {[...items, ...items].map((t, i) => (
            <span key={i} className="inline-flex items-center gap-12">
              {t}
              <span className="text-warm">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

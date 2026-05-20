import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { services } from "@/lib/siteConfig";
import { textWipe, viewportOnce } from "@/lib/animations";

export function Services() {
  return (
    <section id="services" className="bg-cream pt-32 pb-20 md:pt-48 md:pb-28 px-6">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-8 md:mb-12">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-moss mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-moss/40" />
            Our garden services
          </div>
          <motion.h2
            variants={textWipe}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="font-display italic text-6xl md:text-8xl leading-[0.9] text-ink max-w-4xl"
          >
            Thoughtful services for every season.
          </motion.h2>
        </div>

        <div className="flex flex-wrap justify-center gap-8">
          {services.map((s, i) => (
            <Link
              key={s.id}
              to="/services/$serviceId"
              params={{ serviceId: s.id }}
              className="block w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.35rem)] h-auto"
            >
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-ink/5 h-full"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={s.img}
                    alt={s.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-forest font-mono text-xs">{s.n}</span>
                    <div className="flex gap-2">
                      {s.tags.slice(0, 2).map((t) => (
                        <span
                          key={t}
                          className="text-[9px] font-mono uppercase tracking-widest px-2 py-1 rounded-full bg-cream text-ink/70"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <h3 className="font-serif text-2xl text-ink mb-3 group-hover:text-forest transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-ink/70 text-sm leading-relaxed mb-6">{s.desc}</p>
                  <div className="h-px w-0 bg-forest group-hover:w-full transition-all duration-500" />
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { team } from "@/lib/siteConfig";
import { viewportOnce } from "@/lib/animations";

export function Team() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["10%", "-30%"]);

  const heights = ["md:mt-0", "md:mt-24", "md:mt-12", "md:mt-32"];

  return (
    <section ref={ref} className="relative bg-cream py-28 md:py-40 px-6 overflow-hidden">
      <motion.div
        style={{ x }}
        aria-hidden
        className="pointer-events-none absolute top-12 left-0 right-0 whitespace-nowrap font-display italic text-[18vw] leading-none text-ink/[0.06]"
      >
        Experts. Meet our experts. Meet our
      </motion.div>

      <div className="relative mx-auto max-w-[1400px]">
        <div className="grid md:grid-cols-12 gap-10 items-end mb-16">
          <div className="md:col-span-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-moss mb-6">
              ◦ The studio
            </div>
            <h2 className="font-display italic text-5xl md:text-7xl text-ink leading-[0.95]">
              Meet our growers.
            </h2>
          </div>
          <p className="md:col-span-4 md:col-start-8 text-ink/70 text-lg">
            A small team of designers, horticulturists, and craftspeople — every
            garden touched by every set of hands.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {team.map((m, i) => (
            <motion.article
              key={m.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8 }}
              className={`group ${heights[i]}`}
            >
              <div className="font-mono text-[10px] uppercase tracking-widest text-moss mb-3">
                ◦ {m.role}
              </div>
              <div className="relative overflow-hidden rounded-2xl bg-cream-light border border-ink/5 group-hover:shadow-xl group-hover:ring-1 group-hover:ring-moss/30 transition-all">
                <div
                  className="aspect-[3/4] bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url(${m.img})` }}
                />
              </div>
              <div className="mt-4">
                <div className="font-serif text-xl text-ink">{m.name}</div>
                <p className="text-sm text-ink/65 mt-1 leading-relaxed">{m.bio}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import { textWipe, viewportOnce, fadeUp, stagger } from "@/lib/animations";
import { AnimatedCounter } from "../ui/AnimatedCounter";

export function About() {
  return (
    <section id="about" className="relative bg-cream py-28 md:py-40 px-6">
      <div className="mx-auto max-w-[1400px]">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid md:grid-cols-12 gap-10 md:gap-16 items-start"
        >
          <motion.div variants={fadeUp} className="md:col-span-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-moss">
              ◦ About our Verdara studio
            </div>
          </motion.div>

          <motion.div
            variants={textWipe}
            className="md:col-span-8 font-serif text-3xl md:text-5xl leading-[1.15] text-ink"
          >
            We design thoughtful gardens that balance beauty, sustainability, and
            the way real families live outdoors, gardens that grow into the
            home rather than around it.
          </motion.div>
        </motion.div>

        <div className="mt-20 md:mt-28 grid md:grid-cols-12 gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, y: 40, rotate: 2 }}
            whileInView={{ opacity: 1, y: 0, rotate: 1 }}
            viewport={viewportOnce}
            whileHover={{ rotate: 0, scale: 1.02 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-7 relative"
          >
            <div
              className="aspect-[4/5] md:aspect-[7/6] w-full rounded-3xl bg-cover bg-center shadow-2xl"
              style={{
                backgroundImage:
                  "url(https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=1600&q=85)",
              }}
            />
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={viewportOnce}
              transition={{ type: "spring", stiffness: 180, damping: 16, delay: 0.4 }}
              className="absolute -bottom-8 -left-6 md:-left-10 bg-cream rounded-2xl shadow-xl p-6 w-[230px]"
            >
              <div className="font-mono text-[10px] uppercase tracking-widest text-moss mb-2">
                Experience
              </div>
              <div className="font-display text-6xl text-forest leading-none">
                <AnimatedCounter to={10} />+
              </div>
              <div className="text-sm text-ink/70 mt-1">years cultivating gardens</div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:col-span-5 md:pt-16"
          >
            <p className="text-ink/75 text-lg leading-relaxed">
              From a single courtyard to a coastal estate, our studio approaches
              every garden as a living portrait — layered with native species,
              soft architecture, and the quiet rituals of seasonal care.
            </p>
            <a
              href="#services"
              className="mt-8 inline-flex items-center gap-3 text-forest group"
            >
              <span className="relative pb-1">
                More about us
                <span className="absolute left-0 bottom-0 w-full h-px bg-forest scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500" />
              </span>
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>

            <div className="mt-12 grid grid-cols-2 gap-6">
              <div>
                <div className="font-display text-4xl text-forest">
                  <AnimatedCounter to={180} />+
                </div>
                <div className="text-xs font-mono uppercase tracking-widest text-ink/60 mt-1">
                  Gardens shaped
                </div>
              </div>
              <div>
                <div className="font-display text-4xl text-forest">
                  <AnimatedCounter to={4.9} />/5
                </div>
                <div className="text-xs font-mono uppercase tracking-widest text-ink/60 mt-1">
                  Client rating
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

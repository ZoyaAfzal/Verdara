import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { testimonials } from "@/lib/siteConfig";
import { viewportOnce, textWipe } from "@/lib/animations";

export function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((v) => (v + 1) % testimonials.length), 5500);
    return () => clearInterval(t);
  }, [paused]);

  const t = testimonials[i];

  return (
    <section className="bg-cream-light py-28 md:py-40 px-6">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid md:grid-cols-12 gap-10 items-end mb-16">
          <motion.h2
            variants={textWipe}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="md:col-span-7 font-display italic text-5xl md:text-7xl text-ink leading-[0.95]"
          >
            Trusted for exceptional landscapes.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={viewportOnce}
            transition={{ type: "spring", stiffness: 200, damping: 18, delay: 0.2 }}
            className="md:col-span-4 md:col-start-9 rounded-2xl bg-cream p-6 shadow-md border border-ink/5 relative overflow-hidden"
          >
            <motion.div
              animate={{ opacity: [0.3, 0.8, 0.3] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -inset-1 bg-gradient-to-br from-moss/20 via-transparent to-warm/15 blur-2xl"
            />
            <div className="relative">
              <div className="font-display text-5xl text-forest">4.9/5</div>
              <div className="text-warm tracking-widest text-xl mt-1">★★★★★</div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-ink/60 mt-3">
                Based on 24 verified client reviews
              </div>
            </div>
          </motion.div>
        </div>

        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="relative rounded-3xl bg-cream shadow-xl border border-ink/5 p-8 md:p-14 min-h-[360px] overflow-hidden"
        >
          <span className="absolute top-4 right-8 font-display text-[12rem] leading-none text-forest/10 select-none">
            "
          </span>
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="text-warm tracking-widest mb-6">
                {"★".repeat(t.rating)}
              </div>
              <h3 className="font-serif text-3xl md:text-4xl text-ink leading-snug max-w-3xl">
                {t.headline}
              </h3>
              <p className="text-ink/70 mt-6 text-lg max-w-2xl">{t.body}</p>
              <div className="mt-10 flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${t.avatar})` }}
                />
                <div>
                  <div className="font-serif text-lg text-ink">{t.name}</div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-ink/55">
                    {t.role}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="absolute bottom-8 right-8 flex gap-2">
            {testimonials.map((_, k) => (
              <button
                key={k}
                onClick={() => setI(k)}
                aria-label={`Review ${k + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  i === k ? "w-8 bg-forest" : "w-2 bg-ink/20"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="mt-8 text-right">
          <a href="#" className="text-forest hover:underline underline-offset-4">
            Read all reviews →
          </a>
        </div>
      </div>
    </section>
  );
}

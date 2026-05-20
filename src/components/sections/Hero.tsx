import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { site } from "@/lib/siteConfig";
import { MagneticButton } from "../ui/MagneticButton";
import { Leaf } from "../ui/Leaf";

const heroImg =
  "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=2400&q=85";

const words = ["Grow", "something", "beautiful."];

export function Hero() {
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden grain">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImg})` }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/55" aria-hidden />

      {/* Floating service card */}
      <motion.div
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-28 right-6 md:right-12 w-[300px] rounded-2xl bg-forest/90 backdrop-blur-md text-cream p-5 shadow-2xl"
      >
        <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-cream/60 mb-4">
          <span>Our services</span>
          <Leaf className="w-4 h-4" />
        </div>
        <ul className="space-y-3 text-sm">
          {site.heroBullets.map((b) => (
            <li key={b} className="flex items-start gap-3">
              <span className="mt-2 inline-block w-1.5 h-1.5 rounded-full bg-sage" />
              <span className="text-cream/90">{b}</span>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex items-center gap-3 rounded-xl bg-cream/10 p-2">
          <div
            className="w-14 h-10 rounded-md bg-cover bg-center"
            style={{
              backgroundImage:
                "url(https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=200&q=70)",
            }}
          />
          <span className="text-xs font-mono uppercase tracking-widest text-cream/70">Reel 0:42</span>
          <motion.span
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="ml-auto w-7 h-7 rounded-full bg-cream text-forest grid place-items-center"
          >
            ▶
          </motion.span>
        </div>
      </motion.div>

      {/* Hero text */}
      <div className="absolute bottom-0 left-0 right-0 px-6 md:px-12 pb-14 md:pb-20">
        <div className="mx-auto max-w-[1400px]">
          <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-cream/80 mb-6">
            ◦ Landscape & garden studio · est. 2014
          </div>
          <h1 className="font-display text-cream text-[14vw] md:text-[9vw] leading-[0.95] tracking-tight">
            {words.map((w, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.15, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block mr-[0.25em] italic"
              >
                {w}
              </motion.span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.7 }}
            className="mt-8 flex flex-wrap items-center gap-6"
          >
            <Link to="/" hash="contact">
              <MagneticButton className="group inline-flex items-center gap-3 rounded-full border border-cream/70 px-7 py-3.5 text-cream text-sm hover:bg-cream hover:text-forest transition-colors">
                Get a free quote
                <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </MagneticButton>
            </Link>
            <Link to="/" hash="projects" className="text-cream/80 text-sm underline-offset-4 hover:underline">
              See our work
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="hidden md:flex absolute bottom-10 right-12 flex-col items-center gap-3 text-cream/70"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] rotate-90 origin-center mt-6">scroll</span>
        <div className="relative w-px h-16 bg-cream/40 overflow-hidden">
          <motion.span
            animate={{ y: [-40, 64] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-cream"
          />
        </div>
      </motion.div>
    </section>
  );
}

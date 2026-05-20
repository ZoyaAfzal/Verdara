import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { projects } from "@/lib/siteConfig";
import { textWipe, viewportOnce, stagger, fadeUp } from "@/lib/animations";
import { Leaf } from "../ui/Leaf";

export function Projects() {
  return (
    <section
      id="projects"
      className="relative bg-forest text-cream overflow-hidden py-28 md:py-40 px-6"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-moss/5 pointer-events-none" aria-hidden>
        <Leaf className="w-[800px] h-[800px] rotate-12" />
      </div>

      <div className="mx-auto max-w-[1400px] relative">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-4xl">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-sage mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-sage/40" />
              Selected projects
            </div>
            <motion.h2
              variants={textWipe}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              className="font-display text-6xl md:text-8xl leading-[0.9] italic"
            >
              Gardens that grow more beautiful with time.
            </motion.h2>
          </div>
        </div>

        <motion.div 
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid md:grid-cols-3 gap-8"
        >
          {projects.map((p) => (
            <motion.div key={p.id} variants={fadeUp}>
              <Link
                to="/projects/$projectId"
                params={{ projectId: p.id }}
                className="group block"
              >
                <div className="relative aspect-[4/5] rounded-3xl overflow-hidden mb-6 shadow-xl">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500" />
                  <div className="absolute bottom-6 left-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <div className="bg-cream/90 backdrop-blur px-5 py-3 rounded-2xl text-forest text-xs font-mono uppercase tracking-widest flex items-center justify-between">
                      View Project
                      <span>↗</span>
                    </div>
                  </div>
                </div>
                <h3 className="font-display text-3xl italic mb-3 group-hover:text-sage transition-colors">
                  {p.title}
                </h3>
                <p className="text-cream/70 text-sm leading-relaxed mb-4 line-clamp-2">
                  {p.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {p.tags.slice(0, 2).map((t) => (
                    <span
                      key={t}
                      className="text-[9px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full bg-cream/10 text-cream/60 border border-cream/5"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { projects } from "@/lib/siteConfig";

export function ProjectPreview() {
  return (
    <section className="bg-forest text-cream py-20 px-6">
      <div className="mx-auto max-w-[1400px]">
        <h2 className="font-display italic text-4xl mb-12">Project Highlights</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((p) => (
            <div key={p.id} className="bg-cream/5 rounded-2xl p-6 flex flex-col">
              <div className="font-display text-2xl italic mb-4">{p.title}</div>
              <p className="text-cream/70 text-sm mb-6 flex-grow">{p.description.substring(0, 100)}...</p>
              <Link
                to="/projects/$projectId"
                params={{ projectId: p.id }}
                className="text-sage text-sm font-mono uppercase tracking-widest hover:text-cream transition-colors"
              >
                Read more →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

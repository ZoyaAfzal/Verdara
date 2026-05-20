import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { projects } from "@/lib/siteConfig";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Leaf } from "@/components/ui/Leaf";
import { textWipe, viewportOnce } from "@/lib/animations";

export const Route = createFileRoute("/projects/$projectId")({
  component: ProjectDetail,
});

function ProjectDetail() {
  const { projectId } = Route.useParams();
  const project = projects.find((p) => p.id === projectId);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream text-ink">
        <div className="text-center">
          <h1 className="text-4xl font-display italic mb-6">Project not found</h1>
          <Link to="/" className="text-sage underline underline-offset-4">
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="bg-cream text-ink min-h-screen">
      <Navbar />

      <section className="relative pt-32 pb-20 px-6">
        <div className="mx-auto max-w-[1400px]">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-sage mb-12 hover:text-forest transition-colors"
          >
            ← Back to projects
          </Link>

          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <div className="flex flex-wrap gap-3 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-full border border-sage/30 text-sage"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h1 className="font-display text-6xl md:text-8xl italic leading-[0.9] mb-10">
                  {project.title}
                </h1>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="aspect-[16/9] rounded-3xl overflow-hidden shadow-2xl mb-12"
              >
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </motion.div>

              <div className="prose prose-lg max-w-none">
                <p className="text-xl md:text-2xl leading-relaxed text-ink/80 italic font-display">
                  {project.description}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 lg:sticky lg:top-32">
              <div className="bg-forest text-cream rounded-3xl p-8 md:p-12 relative overflow-hidden">
                <Leaf className="absolute -right-20 -bottom-20 w-64 h-64 text-moss/20 rotate-45" />

                <h3 className="font-display text-3xl italic mb-8 relative z-10">Project Details</h3>
                
                <dl className="space-y-6 relative z-10">
                  {project.details.map((detail) => (
                    <div key={detail.label} className="border-b border-cream/10 pb-4">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-sage mb-1">
                        {detail.label}
                      </dt>
                      <dd className="text-lg">{detail.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-12 relative z-10">
                  <Link to="/" hash="contact" className="block w-full">
                    <MagneticButton className="w-full bg-cream text-forest rounded-full py-4 text-sm font-medium hover:bg-sage hover:text-cream transition-colors">
                      Inquire about a similar project
                    </MagneticButton>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

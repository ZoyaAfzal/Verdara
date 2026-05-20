import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { posts } from "@/lib/siteConfig";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Leaf } from "@/components/ui/Leaf";

export const Route = createFileRoute("/blog/$postId")({
  component: BlogPostDetail,
});

function BlogPostDetail() {
  const { postId } = Route.useParams();
  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream text-ink">
        <div className="text-center">
          <h1 className="text-4xl font-display italic mb-6">Article not found</h1>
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
        <div className="mx-auto max-w-[1000px]">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-sage mb-12 hover:text-forest transition-colors"
          >
            ← Back to journal
          </Link>

          <header className="mb-12">
            <div className="flex items-center gap-4 mb-6">
              <span className="text-[11px] font-mono uppercase tracking-widest px-3 py-1 rounded-full bg-moss/15 text-moss">
                {post.cat}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-widest text-ink/50">
                {post.date}
              </span>
            </div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="font-display text-5xl md:text-7xl italic leading-[1.1] text-ink"
            >
              {post.title}
            </motion.h1>
          </header>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 1 }}
            className="aspect-[16/9] rounded-3xl overflow-hidden shadow-2xl mb-16"
          >
            <img
              src={post.img}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </motion.div>

          <div className="prose prose-lg prose-moss mx-auto">
            <div className="whitespace-pre-line text-ink/80 leading-relaxed text-lg md:text-xl">
              {post.content}
            </div>
            
            <div className="mt-20 pt-10 border-t border-ink/10 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-forest text-cream grid place-items-center font-display text-xl">
                        V
                    </div>
                    <div>
                        <div className="font-serif text-ink">Verdara Studio</div>
                        <div className="text-xs font-mono uppercase tracking-widest text-ink/50">Editorial Team</div>
                    </div>
                </div>
                <Leaf className="w-10 h-10 text-moss/20" />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

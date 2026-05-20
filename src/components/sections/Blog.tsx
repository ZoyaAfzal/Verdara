import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { posts } from "@/lib/siteConfig";
import { viewportOnce } from "@/lib/animations";

export function Blog() {
  const [feature, ...rest] = posts;

  return (
    <section id="blog" className="bg-cream py-28 md:py-40 px-6">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid md:grid-cols-12 gap-10 items-end mb-16">
          <div className="md:col-span-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-moss mb-6">
              ◦ From our garden journal
            </div>
            <h2 className="font-display italic text-5xl md:text-7xl leading-[0.95] text-ink">
              Tips, ideas & seasonal guides.
            </h2>
          </div>
          <Link to="/" className="md:col-span-3 md:col-start-10 md:text-right text-forest hover:underline underline-offset-4">
            View all articles →
          </Link>
        </div>

        <Link
          to="/blog/$postId"
          params={{ postId: feature.id }}
          className="group block rounded-3xl overflow-hidden bg-cream-light border border-ink/5"
        >
          <div className="grid md:grid-cols-12">
            <div className="md:col-span-7 aspect-[16/10] md:aspect-auto overflow-hidden">
              <div
                className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url(${feature.img})` }}
              />
            </div>
            <div className="md:col-span-5 p-8 md:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-5">
                <span className="text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-full bg-moss/15 text-moss">
                  {feature.cat}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-ink/50">
                  {feature.date}
                </span>
              </div>
              <h3 className="font-serif text-3xl md:text-4xl text-ink leading-tight">
                {feature.title}
              </h3>
              <p className="text-ink/70 mt-4">{feature.excerpt}</p>
              <span className="mt-8 inline-flex items-center gap-2 text-forest">
                Read article
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </span>
            </div>
          </div>
        </Link>

        <div className="grid md:grid-cols-3 gap-8 mt-10">
          {rest.map((p, i) => (
            <Link
              to="/blog/$postId"
              params={{ postId: p.id }}
              key={p.title}
              className="group block"
            >
              <div className="overflow-hidden rounded-2xl">
                <div
                  className="aspect-[4/3] bg-cover bg-center transition-transform duration-700 group-hover:scale-[1.06]"
                  style={{ backgroundImage: `url(${p.img})` }}
                />
              </div>
              <div className="mt-5 flex items-center gap-3">
                <span className="text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-full bg-moss/15 text-moss">
                  {p.cat}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-ink/50">
                  {p.date}
                </span>
              </div>
              <h4 className="mt-3 font-serif text-xl text-ink relative inline">
                <span className="bg-[linear-gradient(var(--forest-dark),var(--forest-dark))] bg-no-repeat bg-[length:0%_1px] bg-[position:0_100%] group-hover:bg-[length:100%_1px] transition-[background-size] duration-500">
                  {p.title}
                </span>
              </h4>
              <p className="text-ink/65 text-sm mt-2">{p.excerpt}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

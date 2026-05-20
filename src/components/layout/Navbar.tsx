import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { site } from "@/lib/siteConfig";
import { Leaf } from "../ui/Leaf";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="hidden md:block bg-cream border-b border-border/60">
        <div className="mx-auto max-w-[1400px] px-6 py-2 flex items-center justify-end text-xs font-mono uppercase tracking-widest text-ink/60">
          <span>{site.hours}</span>
        </div>
      </div>

      <motion.header
        animate={{
          backgroundColor: scrolled ? "rgba(245, 240, 232, 0.78)" : "rgba(245, 240, 232, 0)",
          backdropFilter: scrolled ? "blur(14px)" : "blur(0px)",
          boxShadow: scrolled ? "0 10px 30px -20px rgba(26,32,20,0.25)" : "0 0 0 rgba(0,0,0,0)",
          paddingTop: scrolled ? 12 : 20,
          paddingBottom: scrolled ? 12 : 20,
        }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="sticky top-0 z-50"
      >
        <div className="mx-auto max-w-[1400px] px-6 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-ink">
            <Leaf className="w-6 h-6 text-forest" />
            <span className="font-display text-2xl tracking-tight">{site.brand}</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-10 text-sm">
            {site.nav.map((l) => (
              <Link
                key={l.label}
                to={l.href === "/" ? "/" : "/"}
                hash={l.href.includes("#") ? l.href.split("#")[1] : undefined}
                className="relative group text-ink/80 hover:text-forest transition-colors"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-forest transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              hash="contact"
              className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-forest/60 text-forest text-sm hover:bg-forest hover:text-cream transition-colors"
            >
              Contact Us
            </Link>
            <button
              className="lg:hidden p-2 text-ink"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M3 7h18M3 17h18" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-forest text-cream"
          >
            <div className="flex items-center justify-between px-6 py-5">
              <span className="font-display text-2xl">{site.brand}</span>
              <button onClick={() => setOpen(false)} aria-label="Close" className="p-2">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </button>
            </div>
            <nav className="px-6 py-10 flex flex-col gap-6">
              {site.nav.map((l, i) => (
                <motion.a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * i, duration: 0.4 }}
                  className="font-display text-5xl"
                >
                  {l.label}
                </motion.a>
              ))}
            </nav>
            <div className="absolute bottom-8 right-8 opacity-30">
              <Leaf className="w-40 h-40" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

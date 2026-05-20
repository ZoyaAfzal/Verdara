import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { textWipe, viewportOnce } from "@/lib/animations";

const BEFORE = "https://images.pexels.com/photos/11126106/pexels-photo-11126106.jpeg?auto=format&fit=crop&w=1800&q=85";
const AFTER = "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=1800&q=85";

export function BeforeAfter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0.5);
  const leftPercent = useTransform(x, (v) => `${v * 100}%`);
  const clipInset = useTransform(x, (v) => `inset(0 0 0 ${v * 100}%)`);
  const [width, setWidth] = useState(0);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const update = () => setWidth(containerRef.current?.offsetWidth ?? 0);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Auto-animate on mobile if user hasn't dragged
  useEffect(() => {
    if (dragging) return;
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    if (!isMobile) return;
    const controls = animate(x, [0.3, 0.7, 0.5], {
      duration: 6,
      repeat: Infinity,
      repeatType: "reverse",
      ease: "easeInOut",
    });
    return () => controls.stop();
  }, [dragging, x]);

  const move = (clientX: number) => {
    if (!containerRef.current || width === 0) return;
    const rect = containerRef.current.getBoundingClientRect();
    const ratio = Math.max(0.02, Math.min(0.98, (clientX - rect.left) / rect.width));
    x.set(ratio);
  };

  return (
    <section className="bg-forest text-cream py-28 md:py-40 px-6">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid md:grid-cols-12 gap-10 items-end mb-12 md:mb-16">
          <div className="md:col-span-7">
            <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-sage mb-6">
              ◦ Before & after transformations
            </div>
            <motion.h2
              variants={textWipe}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              className="font-display italic text-5xl md:text-7xl leading-[0.95]"
            >
              From overlooked to overgrown — beautifully.
            </motion.h2>
          </div>
          <p className="md:col-span-4 md:col-start-9 text-cream/70">
            Drag the divider to see what a single season of care can do.
          </p>
        </div>

        <div
          ref={containerRef}
          onPointerDown={(e) => {
            setDragging(true);
            move(e.clientX);
            (e.target as Element).setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (e.buttons === 1) move(e.clientX);
          }}
          onPointerUp={() => setDragging(false)}
          className="relative aspect-[16/10] md:aspect-[16/8] rounded-3xl overflow-hidden shadow-2xl cursor-ew-resize select-none touch-none"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${BEFORE})` }}
          />
          <motion.div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${AFTER})`,
              clipPath: clipInset,
            }}
          />

          <span className="absolute top-5 left-5 text-[10px] font-mono uppercase tracking-widest px-3 py-1.5 rounded-full bg-black/40 backdrop-blur-sm">
            Before
          </span>
          <span className="absolute top-5 right-5 text-[10px] font-mono uppercase tracking-widest px-3 py-1.5 rounded-full bg-cream/85 text-forest">
            After
          </span>

          <motion.div
            style={{ left: leftPercent }}
            className="absolute top-0 bottom-0 -translate-x-1/2 w-px bg-cream"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-cream text-forest grid place-items-center shadow-xl">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M9 6l-5 6 5 6M15 6l5 6-5 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 rounded-2xl bg-black/30 backdrop-blur-sm px-6 py-4 flex flex-wrap gap-x-10 gap-y-2 font-mono text-[11px] uppercase tracking-widest text-cream/80"
        >
          <span>Project · Untouched Backyard</span>
          <span>Location · 214 Meadow Lane</span>
          <span>Duration · 6 weeks</span>
        </motion.div>
      </div>
    </section>
  );
}

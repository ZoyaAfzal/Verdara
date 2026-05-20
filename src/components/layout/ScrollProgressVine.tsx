import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgressVine() {
  const { scrollYProgress } = useScroll();
  const pathLen = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 200);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.svg
      animate={{ opacity: show ? 1 : 0 }}
      transition={{ duration: 0.4 }}
      className="fixed left-4 top-1/2 -translate-y-1/2 z-40 pointer-events-none hidden md:block"
      width="36"
      height="260"
      viewBox="0 0 36 260"
      fill="none"
    >
      <motion.path
        d="M18 4 C 6 60, 30 110, 18 160 C 8 200, 28 240, 18 256"
        stroke="var(--forest-dark)"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
        style={{ pathLength: pathLen }}
      />
      <motion.g style={{ pathLength: pathLen, opacity: pathLen }}>
        <path d="M14 80 C 6 80, 4 72, 8 66 C 14 70, 16 76, 14 80Z" fill="var(--moss)" opacity="0.85" />
        <path d="M22 170 C 30 170, 32 162, 28 156 C 22 160, 20 166, 22 170Z" fill="var(--moss)" opacity="0.85" />
      </motion.g>
    </motion.svg>
  );
}

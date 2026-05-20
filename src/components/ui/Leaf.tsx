export function Leaf({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M4 20C4 12 10 4 20 4C20 14 14 20 4 20Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M4 20C8 16 12 12 18 6" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

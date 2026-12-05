/**
 * The three light rays from the logo, on their own, as a large pulsing accent. Decorative only.
 * Same geometry as the rays in components/logo.tsx, cropped to the rays.
 */
export function BeaconRays({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="12 0 24 10" aria-hidden="true" className={className}>
      <g
        stroke="currentColor"
        strokeWidth={2.2}
        strokeLinecap="round"
        fill="none"
        className="beacon-rays"
      >
        <path d="M17.6 7.6 L14.8 4.8" />
        <path d="M24 6.2 V1.8" />
        <path d="M30.4 7.6 L33.2 4.8" />
      </g>
    </svg>
  );
}

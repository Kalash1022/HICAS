export type IconName = "grid" | "dropper" | "font" | "toggle" | "design" | "variants";

export function FeatureIcon({ name }: { name: IconName }) {
  const common = { width: 25, height: 25, viewBox: "0 0 24 24", fill: "none", "aria-hidden": true } as const;

  if (name === "grid") return <svg {...common}><path d="M7 3v18M17 3v18M3 7h18M3 17h18" stroke="currentColor" strokeWidth="1.8"/><path d="m5 5 2 2m10 10 2 2" stroke="currentColor" strokeWidth="1.8"/></svg>;
  if (name === "dropper") return <svg {...common}><path d="m15.6 3.8 4.6 4.6L9.6 19H5v-4.6L15.6 3.8Z" fill="currentColor"/><path d="m13.4 6 4.6 4.6" stroke="white" strokeWidth="1.3"/></svg>;
  if (name === "font") return <svg {...common}><path d="M7 19h10M9 16l3-11 3 11M9.9 12h4.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>;
  if (name === "toggle") return <svg {...common}><rect x="3" y="7" width="18" height="10" rx="5" fill="currentColor"/><circle cx="16" cy="12" r="3.4" fill="white"/></svg>;
  if (name === "design") return <svg {...common}><path d="m5 4 15 15M15 3l2 2-5 5-2-2 5-5ZM4 14l6 6M3 18l3 3 4-4-3-3-4 4Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/><path d="m17 12 4 4-5 5-4-4" fill="currentColor"/></svg>;
  return <svg {...common}><path d="m12 2 5 5-5 5-5-5 5-5Zm0 10 5 5-5 5-5-5 5-5ZM2 12l5-5 5 5-5 5-5-5Zm10 0 5-5 5 5-5 5-5-5Z" fill="currentColor"/></svg>;
}

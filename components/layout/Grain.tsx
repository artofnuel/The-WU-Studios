/** Film grain overlay — sits above everything, never intercepts clicks. */
export function Grain() {
  return <div aria-hidden className="grain-overlay" />;
}

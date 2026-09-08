// Hand-drawn silhouette, not a Lucide icon — replicates the external ranking
// provider's own review-rating glyph (see note-couleur-externe-ranking.md), so
// it's a deliberate one-off exception to the "Lucide only" icon rule, kept as a
// self-contained SVG rather than sourced from our icon library. Geometry is
// scaled to fill the 24x24 viewBox the same way Lucide's own glyphs do, so it
// reads at the same visual size as the rest of the icon set at a given `size`.
export default function ButterflyIcon({ size = 16, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M11 5C7 0.5 1 2 0.5 7C0 12 6 13 11 10.5V5Z" fill={color} />
      <path d="M11 11C6 9.5 1 12 1.5 17C2 22 8 20.5 11 15.5V11Z" fill={color} />
      <path d="M13 5C17 0.5 23 2 23.5 7C24 12 18 13 13 10.5V5Z" fill={color} />
      <path d="M13 11C18 9.5 23 12 22.5 17C22 22 16 20.5 13 15.5V11Z" fill={color} />
      <path d="M12 3.2C11.3 3.2 10.8 3.8 10.8 4.6V19.4C10.8 20.2 11.3 20.8 12 20.8C12.7 20.8 13.2 20.2 13.2 19.4V4.6C13.2 3.8 12.7 3.2 12 3.2Z" fill={color} />
      <path d="M11.2 4C10.5 2.4 9.2 1.3 8.2 1" stroke={color} strokeWidth="1" fill="none" strokeLinecap="round" />
      <path d="M12.8 4C13.5 2.4 14.8 1.3 15.8 1" stroke={color} strokeWidth="1" fill="none" strokeLinecap="round" />
    </svg>
  );
}

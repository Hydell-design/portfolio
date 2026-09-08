// #EF8C00 belongs to the external ranking-data provider (see
// note-couleur-externe-ranking.md), not this design system — keep it as a fixed
// literal value shared by every element that must match that provider's identity
// (the "Rank #X of Y" badge, its review-score icon), never a theme token.
export const EXTERNAL_RANKING_COLOR = "#EF8C00";
// Same hue as EXTERNAL_RANKING_COLOR, darkened to L16% — verified 4.73:1 against
// a #EF8C00 fill (WCAG AA requires >=4.5:1), for text sitting directly on that
// fill rather than on a pale tint of it.
export const EXTERNAL_RANKING_COLOR_DARK = "#523000";

// Tour-operator / airline brand colors — fixed, real-world brand identities
// supplied directly by the user for this mock dataset, not design-system tokens
// and not theme-varying, same rationale as EXTERNAL_RANKING_COLOR above.
export const TOUR_OPERATOR_COLORS = {
  VAC: "#D80621",
  VAT: "#003DA5",
  VWQ_TEAL: "#00AAA6",
  VWQ_NAVY: "#003C71",
  SWG: "#FF6000",
  SQV: "#ED1C24",
};

import { EXTERNAL_RANKING_COLOR, EXTERNAL_RANKING_COLOR_DARK } from "../../constants.js";

// Solid fill in the fixed external orange, with a darker same-hue text color
// verified to clear WCAG AA (>=4.5:1) against that fill — see constants.js.
export default function RankingBadge({ rank, outOf }) {
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-bold uppercase"
      style={{
        color: EXTERNAL_RANKING_COLOR_DARK,
        backgroundColor: EXTERNAL_RANKING_COLOR,
      }}
    >
      Rank #{rank} of {outOf}
    </span>
  );
}

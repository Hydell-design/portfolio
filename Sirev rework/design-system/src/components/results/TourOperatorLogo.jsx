import { Star } from "lucide-react";
import { TOUR_OPERATOR_MAP } from "../../data.js";
import { TOUR_OPERATOR_COLORS } from "../../constants.js";

// Plain code-in-a-shape marks — not Lucide icons, not a leaf/star silhouette
// on purpose: an early maple-leaf glyph for VAC read as an ambiguous red
// star/asterisk and risked being misread as a Canadian flag symbol rather
// than a company mark. Every shape now always carries the operator's code as
// visible text, so no badge relies on color/shape alone to be identified.
function Monogram({ code, color }) {
  return (
    <span
      className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[7px] font-bold leading-none text-white"
      style={{ backgroundColor: color }}
      aria-hidden="true"
    >
      {code}
    </span>
  );
}

function SplitMonogram({ code, colorA, colorB }) {
  return (
    <span
      className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[7px] font-bold leading-none text-white"
      style={{ background: `linear-gradient(90deg, ${colorA} 50%, ${colorB} 50%)` }}
      aria-hidden="true"
    >
      {code}
    </span>
  );
}

function SquareBadge({ code, color }) {
  return (
    <span
      className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[3px] text-[7px] font-bold leading-none text-white"
      style={{ backgroundColor: color }}
      aria-hidden="true"
    >
      {code}
    </span>
  );
}

export default function TourOperatorLogo({ code }) {
  const operator = TOUR_OPERATOR_MAP[code];
  if (!operator) return null;

  let content;
  if (operator.logo === "monogram") {
    content = <Monogram code={code} color={TOUR_OPERATOR_COLORS[code]} />;
  } else if (operator.logo === "splitMonogram") {
    content = (
      <SplitMonogram code={code} colorA={TOUR_OPERATOR_COLORS.VWQ_TEAL} colorB={TOUR_OPERATOR_COLORS.VWQ_NAVY} />
    );
  } else if (operator.logo === "square") {
    content = <SquareBadge code={code} color={TOUR_OPERATOR_COLORS[code]} />;
  } else if (operator.logo === "star") {
    content = (
      <>
        <Star
          size={14}
          strokeWidth={1.5}
          fill={TOUR_OPERATOR_COLORS[code]}
          color={TOUR_OPERATOR_COLORS[code]}
          aria-hidden="true"
        />
        <span className="text-[10px] font-semibold text-neutral-700">{code}</span>
      </>
    );
  }

  return (
    <span
      title={operator.name}
      aria-label={operator.name}
      className="inline-flex h-7 items-center gap-1 rounded-sm border border-neutral-200 bg-neutral-50 px-1.5"
    >
      {content}
    </span>
  );
}

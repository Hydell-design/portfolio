import ButterflyIcon from "./ButterflyIcon.jsx";
import { EXTERNAL_RANKING_COLOR } from "../../constants.js";

export default function ReviewScore({ score, count }) {
  return (
    <div className="flex items-center gap-1 text-xs text-neutral-600">
      <ButterflyIcon size={14} color={EXTERNAL_RANKING_COLOR} />
      <span>
        {score.toFixed(1)} ({count.toLocaleString()} reviews)
      </span>
    </div>
  );
}

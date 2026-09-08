import { Star } from "lucide-react";

export default function StarRating({ stars, size = 16 }) {
  return (
    <div className="flex items-center gap-0.5" role="img" aria-label={`${stars} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          size={size}
          strokeWidth={1.5}
          className={i < stars ? "fill-warning-500 text-warning-500" : "fill-transparent text-neutral-300"}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

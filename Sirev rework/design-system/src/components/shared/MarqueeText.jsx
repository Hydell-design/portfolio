import { useEffect, useRef, useState } from "react";

// Stays static (truncated with an ellipsis) when the text fits; only scrolls
// when it actually overflows its container, measured via scrollWidth vs
// clientWidth rather than guessed from character count.
export default function MarqueeText({ text, className = "" }) {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const [isOverflowing, setIsOverflowing] = useState(false);

  useEffect(() => {
    const measure = () => {
      if (!containerRef.current || !textRef.current) return;
      setIsOverflowing(textRef.current.scrollWidth > containerRef.current.clientWidth);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [text]);

  return (
    <div ref={containerRef} className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div className={isOverflowing ? "marquee-track inline-flex w-max" : ""}>
        <span ref={textRef} className={isOverflowing ? "pr-10" : "block truncate"}>
          {text}
        </span>
        {isOverflowing ? (
          <span className="pr-10" aria-hidden="true">
            {text}
          </span>
        ) : null}
      </div>
    </div>
  );
}

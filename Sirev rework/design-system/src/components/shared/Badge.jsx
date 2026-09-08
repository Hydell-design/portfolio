const TONE_CLASSES = {
  brand: "bg-brand-50 text-brand-700",
  warning: "bg-warning-100 text-warning-900",
  success: "bg-success-100 text-success-900",
  neutral: "bg-neutral-100 text-neutral-700",
  danger: "bg-danger-100 text-danger-900",
};

export default function Badge({ tone = "neutral", pill = true, icon: Icon, children, className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium ${
        pill ? "rounded-full" : "rounded-sm"
      } ${TONE_CLASSES[tone]} ${className}`}
    >
      {Icon ? <Icon size={12} strokeWidth={2} aria-hidden="true" /> : null}
      {children}
    </span>
  );
}

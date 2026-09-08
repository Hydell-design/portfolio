const VARIANT_CLASSES = {
  primary: "bg-brand-600 text-white hover:bg-brand-700",
  secondary: "bg-white border border-neutral-300 text-neutral-900 hover:bg-neutral-50",
  tonal: "bg-brand-100 text-brand-700 hover:bg-brand-200",
};

export default function Button({ variant = "primary", className = "", children, ...props }) {
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-1.5 rounded-sm px-4 py-2 text-sm font-medium transition-colors duration-150 ${VARIANT_CLASSES[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default function FilterSection({ title, type, options, selected, onChange, allowCheckAll = false }) {
  const allSelected = type === "checkbox" && options.length > 0 && options.every((o) => selected.includes(o.value));

  const handleCheckAll = () => {
    onChange(allSelected ? [] : options.map((o) => o.value));
  };

  return (
    <div className="border-t border-neutral-100 px-4 py-3 first:border-t-0">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-wide text-neutral-700">{title}</p>
        {allowCheckAll ? (
          <button type="button" onClick={handleCheckAll} className="text-xs font-medium text-brand-600 hover:text-brand-700">
            {allSelected ? "Clear" : "Check all"}
          </button>
        ) : null}
      </div>

      <ul className="mt-2 space-y-1.5">
        {options.map((option) => {
          const isChecked = type === "radio" ? selected === option.value : selected.includes(option.value);
          return (
            <li key={option.value}>
              <label className="flex cursor-pointer items-center justify-between gap-2 text-sm text-neutral-700 hover:text-neutral-900">
                <span className="flex items-center gap-2">
                  <input
                    type={type}
                    name={title}
                    checked={isChecked}
                    onChange={() => {
                      if (type === "radio") {
                        onChange(isChecked ? null : option.value);
                      } else {
                        onChange(
                          isChecked ? selected.filter((v) => v !== option.value) : [...selected, option.value]
                        );
                      }
                    }}
                    className="h-4 w-4 rounded-sm border-neutral-300 text-brand-600 focus:ring-2 focus:ring-brand-200"
                  />
                  {option.label}
                </span>
                {option.fromPrice != null ? (
                  <span className="text-xs text-neutral-500">from ${option.fromPrice}</span>
                ) : null}
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

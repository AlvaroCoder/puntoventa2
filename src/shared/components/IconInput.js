export function IconInput({
  icon: Icon,
  value,
  placeholder,
  onChange,
  className = "",
  ...props
}) {
  return (
    <div className="relative">
      {Icon && (
        <Icon
          size={16}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
          style={{ color: "rgba(57,96,169,0.55)" }}
        />
      )}
      <input
        className={`h-11 w-full rounded-lg border text-[15px] outline-none transition-all
          border-[rgba(31,47,87,0.2)] bg-white text-[#1F2F57]
          placeholder:text-[rgba(31,47,87,0.32)]
          focus:border-[#3960A9] focus:ring-2 focus:ring-[#3960A9]/[0.14]
          disabled:cursor-not-allowed disabled:bg-[#F8FAFC] disabled:opacity-55
          ${Icon ? "pl-9 pr-3" : "px-4"}
          ${className}`}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        {...props}
      />
    </div>
  );
}

function Input({
  type = "text",
  placeholder = "",
  value,
  onChange,
  className = "",
}) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={`
        w-full
        px-4
        py-3
        bg-slate-800
        text-white
        border
        border-slate-700
        rounded-lg
        outline-none
        focus:border-blue-500
        focus:ring-2
        focus:ring-blue-500
        ${className}
      `}
    />
  );
}

export default Input;
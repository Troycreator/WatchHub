function Button({
  children,
  type = "button",
  onClick,
  className = "",
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`
        bg-blue-600
        hover:bg-blue-700
        text-white
        px-4
        py-2
        rounded-lg
        font-medium
        transition
        duration-200
        cursor-pointer
        ${className}
      `}
    >
      {children}
    </button>
  );
}

export default Button;
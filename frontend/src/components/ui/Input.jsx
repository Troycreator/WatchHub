import { Search } from "lucide-react";

function Input({
  icon,
  className = "",
  ...props
}) {
  return (
    <div className="relative w-full">

      {icon && (
        <Search
          size={20}
          className="
            pointer-events-none
            absolute
            left-4
            top-1/2
            -translate-y-1/2
            text-zinc-500
          "
        />
      )}

      <input
        {...props}
        className={`
          w-full
          rounded-2xl
          border
          border-zinc-800
          bg-zinc-900/80
          px-12
          py-4
          text-white
          placeholder:text-zinc-500
          backdrop-blur
          transition-all
          duration-300
          focus:outline-none
          focus:ring-4
          focus:ring-violet-500/20
          focus:border-violet-500
          ${className}
        `}
      />

    </div>
  );
}

export default Input;
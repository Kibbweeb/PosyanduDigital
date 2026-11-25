import Spinner from "./Spinner";

export default function Button({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  className = "",
  ...props
}) {
  const variants = {
    primary: "bg-primary text-white hover:bg-primary-hover",
  };

  const sizes = {
    none: "p-0",
    sm: "px-4 py-2",
    md: "px-6 py-3",
    lg: "px-8 py-4",
  };

  return (
    <button
      className={`rounded-md font-semibold text-sm lg:text-base cursor-pointer hover:translate-y-1 transition duration-300 ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={loading}
      {...props}
    >
      {loading ? (
        <span className="inline-flex items-center justify-center gap-2">
          <Spinner size="sm" className="text-current" />
          Memuat...
        </span>
      ) : (
        children
      )}
    </button>
  );
}

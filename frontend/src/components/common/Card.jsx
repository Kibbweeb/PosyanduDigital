export default function Card({
  children,
  variant = "default",
  padding = "md",
  hoverable = false,
  className = "",
  ...props
}) {
  const variants = {
    default: "bg-surface border-2 border-gray-300",
  };

  const paddings = {
    none: "p-0",
    sm: "p-2",
    md: "p-4",
    lg: "p-6",
  };

  return (
    <div
      className={`rounded-lg shadow-lg transition-all duration-300 ${variants[variant]} ${paddings[padding]} ${
        hoverable ? "transition hover:border-primary hover:translate-y-1" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
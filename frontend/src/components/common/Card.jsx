export default function Card({
  children,
  variant = "default",
  padding = "md",
  rounded = "md",
  shadow = "none",
  hoverable = false,
  className = "",
  ...props
}) {
  const variants = {
    default: "bg-surface border border-border",
    secondary: "border border-border bg-background",
  };

  const paddings = {
    none: "p-0",
    sm: "p-2",
    md: "p-4",
    lg: "p-6",
  };

  const roundeds = {
    none: "rounded-none",
    xs: "rounded-sm",
    sm: "rounded-md",
    md: "rounded-lg",
    lg: "rounded-2xl",
    xl: "rounded-3xl",
  }

  const shadows = {
    none: "shadow-none",
    sm: "shadow-sm",
    md: "shadow-md",
    lg: "shadow-lg",
  }

  return (
    <div
      className={`transition-all duration-300 ${variants[variant]} ${paddings[padding]} ${roundeds[rounded]} ${shadows[shadow]} ${
        hoverable ? "transition hover:shadow-md hover:-translate-y-0.5" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
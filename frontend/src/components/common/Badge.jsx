const variants = {
  success: "bg-success/15 text-primary",
  warning: "bg-warning/15 text-amber-800",
  danger: "bg-danger/10 text-danger",
  info: "bg-info/10 text-info",
  milestone: "bg-milestone/10 text-milestone",
  neutral: "bg-border text-text-muted",
};

export default function Badge({
  children,
  variant = "neutral",
  className = "",
}) {
  return (
    <span
      className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}

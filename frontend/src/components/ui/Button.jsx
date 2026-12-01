const variants = {
  primary:
    "bg-primary text-on-primary hover:opacity-90 active:scale-95",
  secondary:
    "bg-transparent border border-white/10 text-white hover:border-white/20 hover:bg-white/5 active:scale-95",
  ghost:
    "bg-transparent text-on-surface-variant hover:text-white",
};

export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  return (
    <button
      className={`px-6 py-3 rounded-lg font-body text-sm font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
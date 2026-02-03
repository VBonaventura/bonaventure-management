export function Button({ children, className, variant }) {
  const base = "bg-blue-600 text-white font-semibold hover:bg-blue-700 transition";
  const outline = "border border-blue-600 text-blue-600 hover:bg-blue-50 transition";
  return (
    <button className={`${variant === "outline" ? outline : base} ${className}`}>
      {children}
    </button>
  );
}
export default function AIIndicator({ children, className = "" }) {
  return (
    <div className={`shimmer-border ${className}`}>
      <div className="bg-surface-container-lowest/90 backdrop-blur-2xl rounded-xl px-4 py-3">
        {children}
      </div>
    </div>
  );
}
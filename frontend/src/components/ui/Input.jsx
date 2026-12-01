import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function Input({ label, error, type = "text", className = "", ...props }) {
  const [showPassword, setShowPassword] = useState(false);
  const isPasswordField = type === "password";
  const inputType = isPasswordField ? (showPassword ? "text" : "password") : type;

  return (
    <div className="w-full">
      {label && (
        <label className="block text-xs font-semibold tracking-wide text-on-surface-variant mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          type={inputType}
          className={`w-full bg-[#0D0D0D] border border-white/10 rounded-lg px-4 py-3 ${
            isPasswordField ? "pr-11" : ""
          } text-white placeholder-on-surface-variant/40 outline-none transition-all duration-200 focus:border-white/30 focus:shadow-[0_0_20px_rgba(255,255,255,0.05)] ${
            error ? "border-error" : ""
          } ${className}`}
          {...props}
        />
        {isPasswordField && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-white transition-colors"
            tabIndex={-1}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      {error && <p className="mt-1.5 text-xs text-error">{error}</p>}
    </div>
  );
}
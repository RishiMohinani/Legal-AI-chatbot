import { AIIndicator } from "../ui";

export default function TypingIndicator() {
  return (
    <div className="flex justify-start mb-4">
      <AIIndicator className="max-w-[200px]">
        <div className="flex gap-1.5 items-center py-1">
          <span className="w-1.5 h-1.5 bg-white/60 rounded-full animate-bounce [animation-delay:-0.3s]" />
          <span className="w-1.5 h-1.5 bg-white/60 rounded-full animate-bounce [animation-delay:-0.15s]" />
          <span className="w-1.5 h-1.5 bg-white/60 rounded-full animate-bounce" />
        </div>
      </AIIndicator>
    </div>
  );
}
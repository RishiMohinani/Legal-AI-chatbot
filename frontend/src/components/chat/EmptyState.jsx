import { GlassCard } from "../ui";
import { FileText, Scale, Search, BookOpen } from "lucide-react";
import { useAuthStore } from "../../store/authStore";

const prompts = [
  {
    icon: FileText,
    title: "Know Your Rights",
    desc: "What are my rights if I'm stopped by the police?",
  },
  {
    icon: Scale,
    title: "Understand a Charge",
    desc: "Explain what criminal intimidation means under Indian law.",
  },
  {
    icon: Search,
    title: "File a Complaint",
    desc: "How do I file an FIR for a theft?",
  },
  {
    icon: BookOpen,
    title: "Court Procedure",
    desc: "What happens after an FIR is filed?",
  },
];

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
};

export default function EmptyState({ onSelectPrompt }) {
  const user = useAuthStore((s) => s.user);
  const firstName = user?.name?.split(" ")[0] || "there";

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
      <p className="text-on-surface-variant text-label-sm uppercase tracking-wide mb-2">
        Legal Ai-chat Bot
      </p>
      <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-white text-center mb-2">
        {getGreeting()}, {firstName}
      </h1>
      <p className="text-on-surface-variant text-body-md text-center max-w-lg mb-10">
        How can I help with your legal question today?
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl">
        {prompts.map(({ icon: Icon, title, desc }) => (
          <GlassCard
            key={title}
            onClick={() => onSelectPrompt(desc)}
            className="p-5 cursor-pointer text-left"
          >
            <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center mb-3">
              <Icon size={18} className="text-on-surface-variant" />
            </div>
            <h3 className="font-headline text-label-md text-white mb-1">{title}</h3>
            <p className="text-on-surface-variant text-body-sm">{desc}</p>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
import { MessageCircle } from "lucide-react";
import { useI18n } from "@/lib/i18n";

const PHONE = "258823332000";

export const WhatsAppFloat = () => {
  const { t } = useI18n();
  const message = encodeURIComponent(t<string>("whatsapp.message"));
  const href = `https://wa.me/${PHONE}?text=${message}`;
  const label = t<string>("whatsapp.label");

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="fixed bottom-6 right-6 z-50 group flex items-center gap-3 rounded-full bg-[hsl(142_70%_45%)] hover:bg-[hsl(142_70%_40%)] text-white shadow-elegant hover:shadow-glow transition-smooth pl-4 pr-5 py-3 hover:-translate-y-0.5"
    >
      <span className="absolute inset-0 rounded-full bg-[hsl(142_70%_45%)] animate-ping opacity-20" aria-hidden />
      <MessageCircle className="h-6 w-6 relative" />
      <span className="hidden sm:inline text-sm font-semibold relative">{label}</span>
    </a>
  );
};

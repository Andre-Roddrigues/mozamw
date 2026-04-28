import { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { ChevronRight, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useI18n } from "@/lib/i18n";
import faqData from "@/messages/faq.json";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

export const FAQSection = () => {
  const { t, locale } = useI18n();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  
  // Carregar FAQ baseado no idioma
  const faq = locale === "pt" ? faqData.pt : faqData.en;

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={staggerContainer}
      className="py-24 bg-gradient-soft"
    >
      <div className="container">
        <motion.div variants={fadeInUp} className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4">
            <HelpCircle className="h-4 w-4" />
            {locale === "pt" ? "FAQ" : "FAQ"}
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold">
            {faq.title}
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            {faq.subtitle}
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faq.items.map((item, idx) => (
            <motion.div
              key={idx}
              variants={fadeInUp}
              className={cn(
                "rounded-xl bg-card border transition-all duration-300",
                openIndex === idx 
                  ? "border-primary shadow-elegant" 
                  : "border-border hover:border-primary/50"
              )}
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full p-6 text-left flex justify-between items-center group"
              >
                <span className="font-semibold text-lg pr-4">
                  {item.question}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === idx ? 90 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="shrink-0"
                >
                  <ChevronRight className={cn(
                    "h-5 w-5 transition-colors",
                    openIndex === idx ? "text-primary" : "text-muted-foreground group-hover:text-primary"
                  )} />
                </motion.div>
              </button>
              
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="px-6 pb-6"
                  >
                    <div className="pt-2 text-muted-foreground leading-relaxed border-t border-border/50">
                      {item.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};
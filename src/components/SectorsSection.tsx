import { useState } from "react";
import { motion, Variants, AnimatePresence } from "framer-motion";
import { Building2, Users, Landmark, CheckCircle2, ArrowRight, Star, Shield, Clock, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";
import sectoresData from "@/messages/sectores.json";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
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

// Mapeamento de ícones do Lucide React
const iconMap: Record<string, React.ReactNode> = {
  "Building2": <Building2 className="h-6 w-6" />,
  "Landmark": <Landmark className="h-6 w-6" />,
  "Users": <Users className="h-6 w-6" />
};

// Mapeamento de ícones grandes para o conteúdo
const largeIconMap: Record<string, React.ReactNode> = {
  "Building2": <Building2 className="h-8 w-8 text-white" />,
  "Landmark": <Landmark className="h-8 w-8 text-white" />,
  "Users": <Users className="h-8 w-8 text-white" />
};

export const SectorsSection = () => {
  const { locale } = useI18n();
  const data = locale === "pt" ? sectoresData.pt : sectoresData.en;
  const [activeSector, setActiveSector] = useState(0);
  const currentSector = data.sectors[activeSector];

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={staggerContainer}
      className="py-24 bg-gradient-soft"
    >
      <div className="container">
        {/* Header */}
        <motion.div variants={fadeInUp} className="text-center max-w-4xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider">
            <Star className="h-4 w-4" />
            {locale === "pt" ? "Público Alvo" : "Target Audience"}
          </span>
          <h2 className="mt-4 font-display font-bold text-3xl sm:text-4xl lg:text-5xl">
            {data.title}
          </h2>
          <p className="mt-4 text-muted-foreground text-md leading-relaxed max-w-2xl mx-auto">
            {data.description}
          </p>
        </motion.div>

        {/* Navigation Tabs */}
        <motion.div variants={fadeInUp} className="flex flex-wrap justify-center gap-4 mb-12">
          {data.sectors.map((sector, idx) => (
            <motion.button
              key={sector.id}
              onClick={() => setActiveSector(idx)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={cn(
                "flex items-center gap-3 px-6 py-3 rounded-full font-semibold transition-all duration-300",
                activeSector === idx
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "bg-background border border-border hover:border-primary hover:text-primary"
              )}
            >
              {iconMap[sector.icon]}
              <span>{sector.title}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSector}
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={staggerContainer}
          >
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Image Section */}
              <motion.div variants={fadeInLeft} className="relative">
                <div className="absolute -inset-4 bg-gradient-brand rounded-3xl opacity-20 blur-2xl" />
                <div className="relative rounded-3xl overflow-hidden shadow-elegant group">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                  <img
                    src={currentSector.image}
                    alt={currentSector.title}
                    className="w-full h-[450px] object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20">
                    <p className="text-white text-sm">{currentSector.description}</p>
                  </div>
                </div>
              </motion.div>

              {/* Content Section */}
              <motion.div variants={fadeInRight}>
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-16 w-16 rounded-2xl bg-gradient-brand grid place-items-center shadow-elegant">
                    {largeIconMap[currentSector.icon]}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-3xl">
                      {currentSector.title}
                    </h3>
                    <div className="h-1 w-20 bg-gradient-brand rounded-full mt-2" />
                  </div>
                </div>

                <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                  {currentSector.description}
                </p>

                <div className="space-y-4 mb-8">
                  {currentSector.features.map((feature: string, fIdx: number) => (
                    <motion.div
                      key={fIdx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + fIdx * 0.1 }}
                      className="flex items-start gap-3 group"
                    >
                      <div className="mt-1">
                        <CheckCircle2 className="h-5 w-5 text-primary group-hover:scale-110 transition-transform" />
                      </div>
                      <span className="text-foreground/80">{feature}</span>
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <Button asChild variant="hero" size="lg">
                    <Link to="https://wa.me/+258823399000?text=Olá! Gostaria de mais informações sobre os vossos serviços." target="_blank" rel="noopener noreferrer">
                      {locale === "pt" ? "Solicitar Informações" : "Request Information"}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Trust Badges */}
        {/* <motion.div
          variants={fadeInUp}
          className="mt-20 flex flex-wrap justify-center gap-8 pt-8 border-t border-border"
        >
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-primary" />
            <span className="text-sm font-medium">{locale === "pt" ? "Qualidade Certificada" : "Certified Quality"}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-primary" />
            <span className="text-sm font-medium">{locale === "pt" ? "10+ Anos de Experiência" : "10+ Years Experience"}</span>
          </div>
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-primary" />
            <span className="text-sm font-medium">{locale === "pt" ? "Suporte Dedicado 24/7" : "Dedicated 24/7 Support"}</span>
          </div>
        </motion.div> */}
      </div>
    </motion.section>
  );
};
import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowRight, Car, Truck, Factory, Tractor, Zap, Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, Variants } from "framer-motion";

// Imagens (substitua pelos seus caminhos reais)
import viaturaPrincipal from "/imagens/viaturas/principal.jpg";
import viaturaAcessorio1 from "/imagens/viaturas/acessorio1.jpg";
import viaturaAcessorio2 from "/imagens/viaturas/acessorio2.webp";
import viaturaAcessorio3 from "/imagens/viaturas/acessorio3.jpg";
import viaturaAcessorio4 from "/imagens/viaturas/acessorio4.jpg";

import camiaoPrincipal from "/imagens/camioes/principal.jpg";
import camiaoAcessorio1 from "/imagens/camioes/acessorio1.jpg";
import camiaoAcessorio2 from "/imagens/camioes/acessorio2.jpg";
import camiaoAcessorio3 from "/imagens/camioes/acessorio3.jpg";
import camiaoAcessorio4 from "/imagens/camioes/acessorio4.jpg";

import equipamentoPrincipal from "/imagens/equipamentos/principal.jpg";
import equipamentoAcessorio1 from "/imagens/equipamentos/acessorio1.jfif";
import equipamentoAcessorio2 from "/imagens/equipamentos/acessorio2.png";
import equipamentoAcessorio3 from "/imagens/equipamentos/acessorio3.webp";
import equipamentoAcessorio4 from "/imagens/equipamentos/acessorio4.jfif";

import agricolaPrincipal from "/imagens/agricola/principal.jpg";
import agricolaAcessorio1 from "/imagens/agricola/acessorio1.jpg";
import agricolaAcessorio2 from "/imagens/agricola/acessorio2.webp";
import agricolaAcessorio3 from "/imagens/agricola/acessorio3.jpg";
import agricolaAcessorio4 from "/imagens/agricola/acessorio4.webp";

import geradorPrincipal from "/imagens/geradores/principal.png";
import geradorAcessorio1 from "/imagens/geradores/acessorio1.jpg";
import geradorAcessorio2 from "/imagens/geradores/acessorio2.jpg";
import geradorAcessorio3 from "/imagens/geradores/acessorio3.png";
import geradorAcessorio4 from "/imagens/geradores/acessorio4.webp";

interface ServiceSection {
  id: string;
  key: string;
  icon: React.ReactNode;
  mainImage: string;
  gallery: string[];
}

// Variantes de animação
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

const imageVariants: Variants = {
  enter: { opacity: 0, scale: 0.9 },
  center: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: "easeOut" as const } },
  exit: { opacity: 0, scale: 1.1, transition: { duration: 0.3, ease: "easeIn" as const } }
};

export const ServicesSection = () => {
  const { t } = useI18n();
  const [activeService, setActiveService] = useState(0);
  const [selectedImage, setSelectedImage] = useState(0);

  const services: ServiceSection[] = [
    {
      id: "viaturas",
      key: "viaturas",
      icon: <Car className="h-6 w-6" />,
      mainImage: viaturaPrincipal,
      gallery: [viaturaPrincipal, viaturaAcessorio1, viaturaAcessorio2, viaturaAcessorio3, viaturaAcessorio4],
    },
    {
      id: "camioes",
      key: "camioes",
      icon: <Truck className="h-6 w-6" />,
      mainImage: camiaoPrincipal,
      gallery: [camiaoPrincipal, camiaoAcessorio1, camiaoAcessorio2, camiaoAcessorio3, camiaoAcessorio4],
    },
    {
      id: "industrial",
      key: "industrial",
      icon: <Factory className="h-6 w-6" />,
      mainImage: equipamentoPrincipal,
      gallery: [equipamentoPrincipal, equipamentoAcessorio1, equipamentoAcessorio2, equipamentoAcessorio3, equipamentoAcessorio4],
    },
    {
      id: "agricola",
      key: "agricola",
      icon: <Tractor className="h-6 w-6" />,
      mainImage: agricolaPrincipal,
      gallery: [agricolaPrincipal, agricolaAcessorio1, agricolaAcessorio2, agricolaAcessorio3, agricolaAcessorio4],
    },
    {
      id: "geradores",
      key: "geradores",
      icon: <Zap className="h-6 w-6" />,
      mainImage: geradorPrincipal,
      gallery: [geradorPrincipal, geradorAcessorio1, geradorAcessorio2, geradorAcessorio3, geradorAcessorio4],
    },
  ];

  const currentService = services[activeService];
  const totalImages = currentService.gallery.length;

  // Navigation functions
  const handlePreviousImage = () => {
    setSelectedImage((prev) => (prev === 0 ? totalImages - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setSelectedImage((prev) => (prev === totalImages - 1 ? 0 : prev + 1));
  };

  // Reset selected image when changing service
  const handleServiceChange = (idx: number) => {
    setActiveService(idx);
    setSelectedImage(0);
  };

  return (
    <motion.section 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={staggerContainer}
      className="py-24 bg-gradient-to-b from-background to-muted/30"
    >
      <div className="container">
        {/* Header */}
        <motion.div variants={fadeInUp} className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider">
            {t<string>("servicesSection.eyebrow")}
          </span>
          <h2 className="mt-4 font-display font-bold text-3xl sm:text-4xl lg:text-5xl">
            {t<string>("servicesSection.title")}
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            {t<string>("servicesSection.subtitle")}
          </p>
        </motion.div>

        {/* Service Navigation Tabs */}
        <motion.div 
          variants={fadeInUp}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {services.map((service, idx) => (
            <motion.button
              key={service.id}
              onClick={() => handleServiceChange(idx)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={cn(
                "flex items-center gap-2 px-5 py-2.5 rounded-full font-medium transition-all duration-300",
                activeService === idx
                  ? "bg-primary text-primary-foreground shadow-lg scale-105"
                  : "bg-background border border-border hover:border-primary hover:text-primary"
              )}
            >
              {service.icon}
              <span className="hidden sm:inline">
                {t<string>(`servicesSection.categories.${service.key}.title`).split(" E ")[0]}
              </span>
              <span className="sm:hidden text-sm">
                {t<string>(`servicesSection.categories.${service.key}.title`).split(" E ")[0].substring(0, 15)}...
              </span>
            </motion.button>
          ))}
        </motion.div>

        {/* Main Service Content */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeService}
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={staggerContainer}
            className="animate-fade-in"
          >
            {/* Main Image Gallery Section */}
            <div className="grid lg:grid-cols-2 gap-12 items-start mb-12">
              {/* Gallery Section */}
              <motion.div variants={fadeInLeft}>
                {/* Main Large Image with Navigation Arrows */}
                <div className="relative rounded-2xl overflow-hidden shadow-elevated group mb-4">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={selectedImage}
                      variants={imageVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      src={currentService.gallery[selectedImage]}
                      alt={t<string>(`servicesSection.categories.${currentService.key}.title`)}
                      className="w-full h-[450px] object-cover"
                    />
                  </AnimatePresence>
                  
                  {/* Navigation Arrows */}
                  <motion.button
                    whileHover={{ scale: 1.1, backgroundColor: "rgba(0,0,0,0.7)" }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handlePreviousImage}
                    className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100"
                    aria-label="Imagem anterior"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.1, backgroundColor: "rgba(0,0,0,0.7)" }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleNextImage}
                    className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100"
                    aria-label="Próxima imagem"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </motion.button>

                  {/* Image Counter */}
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-2 py-1 rounded-md backdrop-blur-sm"
                  >
                    {selectedImage + 1} / {totalImages}
                  </motion.div>
                </div>
                
                {/* Thumbnails - Mobile */}
                <div className="grid md:hidden grid-cols-5 gap-3">
                  {currentService.gallery.map((image, idx) => (
                    <motion.button
                      key={idx}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedImage(idx)}
                      className={cn(
                        "relative rounded-lg overflow-hidden aspect-square transition-all duration-300",
                        selectedImage === idx
                          ? "ring-2 ring-primary ring-offset-2 scale-95"
                          : "opacity-70 hover:opacity-100"
                      )}
                    >
                      <img
                        src={image}
                        alt={`${t<string>(`servicesSection.categories.${currentService.key}.title`)} - Imagem ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                      {selectedImage === idx && (
                        <div className="absolute inset-0 bg-primary/20" />
                      )}
                    </motion.button>
                  ))}
                </div>
              </motion.div>

              {/* Description Section */}
              <motion.div variants={fadeInRight}>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex items-center gap-3 mb-4"
                >
                  <div className="p-2 rounded-xl bg-primary/10 text-primary">
                    {currentService.icon}
                  </div>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl">
                    {t<string>(`servicesSection.categories.${currentService.key}.title`)}
                  </h3>
                </motion.div>
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-muted-foreground text-lg leading-relaxed mb-6"
                >
                  {t<string>(`servicesSection.categories.${currentService.key}.description`)}
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <Button asChild variant="default" size="lg">
                    <Link to="/contacto">
                      {t<string>("servicesSection.cta")} <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </motion.div>
                
                {/* Thumbnails - Desktop */}
                <div className="md:grid hidden mt-16 grid-cols-5 gap-3">
                  {currentService.gallery.map((image, idx) => (
                    <motion.button
                      key={idx}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedImage(idx)}
                      className={cn(
                        "relative rounded-lg overflow-hidden aspect-square transition-all duration-300",
                        selectedImage === idx
                          ? "ring-2 ring-primary ring-offset-2 scale-95"
                          : "opacity-70 hover:opacity-100"
                      )}
                    >
                      <img
                        src={image}
                        alt={`${t<string>(`servicesSection.categories.${currentService.key}.title`)} - Imagem ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                      {selectedImage === idx && (
                        <div className="absolute inset-0 bg-primary/20" />
                      )}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Additional Services - Aluguer de Viaturas Highlight */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          whileHover={{ y: -5 }}
          className="mt-20 p-8 rounded-2xl bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 border border-primary/20"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex items-center gap-4"
            >
              <motion.div 
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="p-3 rounded-full bg-primary/20 text-primary"
              >
                <Calendar className="h-8 w-8" />
              </motion.div>
              <div>
                <h3 className="font-display font-bold text-xl">
                  {t<string>("servicesSection.aluguerTitle")}
                </h3>
                <p className="text-muted-foreground">
                  {t<string>("servicesSection.aluguerSubtitle")}
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button asChild variant="hero" size="lg">
                <Link to="/contacto">
                  {t<string>("servicesSection.aluguerCta")} <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};
import { Link } from "react-router-dom";
import { ArrowRight, Phone, ChevronRight, TrendingUp, Globe, Handshake, Users, Target, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import {
  Truck, Car, Factory, Sprout, Zap, KeyRound,
  ShieldCheck, Globe2, Headphones, Award
} from "lucide-react";
import { motion, Variants } from "framer-motion";
import heroImg from "@/assets/hero.jpg";
import imgViaturas from "@/assets/cat-viaturas.jpg";
import imgCamioes from "@/assets/cat-camioes.jpg";
import imgIndustrial from "@/assets/cat-industrial.jpg";
import imgAgricola from "@/assets/cat-agricola.jpg";
import imgGeradores from "@/assets/cat-geradores.jpg";
import imgAluguer from "@/assets/cat-aluguer.jpg";
import teamPhoto from "@/assets/team-photo.png";
import { SEO } from "@/lib/seo";
import { ServicesSection } from "@/components/servicesAuxiliar";
import { FAQSection } from "@/components/FAQSection";
import { QuickCalculator } from "@/components/QuickCalculator";
import { SectorsSection } from "@/components/SectorsSection";

const serviceIcons: Record<string, React.ComponentType<any>> = {
  viaturas: Car,
  camioes: Truck,
  industrial: Factory,
  agricola: Sprout,
  geradores: Zap,
  aluguer: KeyRound,
};
const serviceImages: Record<string, string> = {
  viaturas: imgViaturas,
  camioes: imgCamioes,
  industrial: imgIndustrial,
  agricola: imgAgricola,
  geradores: imgGeradores,
  aluguer: imgAluguer,
};
const advantageIcons = [Award, Globe2, ShieldCheck, Headphones];

// Variantes de animação com tipos corretos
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

const Index = () => {
  const { t, messages, locale } = useI18n();
  const stats = messages.home.hero.stats;
  const services = messages.services.items;
  const advantages = messages.home.advantages.items;

  return (
    <>
      <SEO
        title={`${t<string>("brand.name")} — ${t<string>("home.hero.title")}`}
        description={t<string>("home.hero.subtitle")}
        path="/"
        keywords="Moz AMW, MOZ A.M.W, mozamw, importação Moçambique, viaturas, carros moçambique, comprar carros moçambique, carros moz, alugar carro moçambique, alugar carro moz, camiões, máquinas industriais, máquinas agrícolas, geradores eléctricos, aluguer de viaturas, Maputo"
        locale={locale === "pt" ? "pt_PT" : "en_US"}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            name: t<string>("brand.name"),
            url: typeof window !== "undefined" ? window.location.origin : "",
            description: t<string>("home.hero.subtitle"),
            address: {
              "@type": "PostalAddress",
              addressLocality: "Maputo",
              addressCountry: "MZ",
            },
          },
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: t<string>("brand.name"),
            url: typeof window !== "undefined" ? window.location.origin : "",
          },
        ]}
      />

      {/* HERO */}
      <motion.section 
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        className="relative min-h-[100vh] flex items-center justify-center overflow-hidden -mt-20 pt-20"
      >
        <div className="absolute inset-0">
          <img src={heroImg} alt="" width={1920} height={1080} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-hero" />
        </div>

        <div className="container relative z-10 py-24">
          <motion.div 
            variants={fadeInUp}
            className="max-w-4xl mx-auto text-center text-white"
          >
            <motion.h1 
              variants={fadeInUp}
              className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.05]"
            >
              {t<string>("home.hero.title")}
            </motion.h1>
            <motion.p 
              variants={fadeInUp}
              className="mt-6 text-lg text-white/85 max-w-2xl mx-auto leading-relaxed"
            >
              {t<string>("home.hero.subtitle")}
            </motion.p>
            <motion.div 
              variants={fadeInUp}
              className="mt-10 flex flex-wrap gap-4 justify-center"
            >
              <Button asChild variant="hero" size="xl">
                <Link to="/contacto">
                  {t<string>("home.hero.cta")} <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="outlineLight" size="xl">
                <Link to="/servicos">{t<string>("home.hero.ctaSecondary")}</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/60 text-xs uppercase tracking-widest"
        >
          ↓ scroll
        </motion.div>
      </motion.section>

      {/* ABOUT */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer}
        className="py-24 bg-gradient-soft"
      >
        <div className="container grid lg:grid-cols-2 gap-14 items-center">
          <motion.div variants={fadeInLeft}>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-mid">
              {t<string>("home.about.eyebrow")}
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              {t<string>("home.about.title")}
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">{t<string>("home.about.p1")}</p>
            <p className="mt-4 text-muted-foreground leading-relaxed">{t<string>("home.about.p2")}</p>
            <ul className="mt-8 grid sm:grid-cols-2 gap-3">
              {messages.home.about.bullets.map((b: string, i: number) => (
                <motion.li 
                  key={i} 
                  variants={fadeInUp}
                  className="flex items-start gap-3 text-sm"
                >
                  <span className="mt-1 h-5 w-5 rounded-md bg-gradient-brand grid place-items-center shrink-0">
                    <ChevronRight className="h-3 w-3 text-white" />
                  </span>
                  <span>{b}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          <motion.div 
            variants={fadeInRight}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-brand rounded-3xl opacity-20 blur-2xl" />
            <div className="relative grid grid-cols-2 gap-4">
              <img src={imgViaturas} alt="" loading="lazy" width={1024} height={768} className="rounded-2xl shadow-card-soft aspect-[4/5] object-cover" />
              <img src={imgIndustrial} alt="" loading="lazy" width={1024} height={768} className="rounded-2xl shadow-card-soft aspect-[4/5] object-cover mt-10" />
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* SERVICES */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer}
        className="py-24"
      >
        <div className="container">
          <motion.div variants={fadeInLeft} className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-mid">
              {t<string>("home.services.eyebrow")}
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              {t<string>("home.services.title")}
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">{t<string>("home.services.subtitle")}</p>
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {services.map((s: any, i: number) => {
              const Icon = serviceIcons[s.key] ?? Car;
              return (
                <motion.div
                  key={s.key}
                  variants={fadeInUp}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  <Link
                    to="/servicos"
                    className="group relative rounded-2xl overflow-hidden bg-card border border-border shadow-card-soft hover:shadow-elegant transition-smooth block"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img src={serviceImages[s.key]} alt={s.title} loading="lazy" width={1024} height={768}
                        className="w-full h-full object-cover transition-smooth group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/10 to-transparent" />
                      <div className="absolute top-4 left-4 h-12 w-12 rounded-xl bg-white/95 backdrop-blur grid place-items-center shadow-card-soft">
                        <Icon className="h-6 w-6 text-brand-deep" />
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="font-display text-xl font-bold">{s.title}</h3>
                      <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{s.short}</p>
                      <span className="mt-4 inline-flex items-center text-sm font-semibold text-brand-mid group-hover:text-brand-deep transition-smooth">
                        {locale === "pt" ? "Saber mais" : "Learn more"} <ArrowRight className="ml-1 h-4 w-4 transition-smooth group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </motion.section>

      {/* SERVICES SECTION COMPONENT */}
      <ServicesSection />

      {/* ADVANTAGES */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer}
        className="py-24 bg-gradient-soft"
      >
        <div className="container">
          <motion.div variants={fadeInUp} className="max-w-3xl mx-auto text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-mid">
              {t<string>("home.advantages.eyebrow")}
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              {t<string>("home.advantages.title")}
            </h2>
          </motion.div>
          <motion.div 
            variants={staggerContainer}
            className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {advantages.map((a: any, i: number) => {
              const Icon = advantageIcons[i % advantageIcons.length];
              return (
                <motion.div
                  key={i}
                  variants={fadeInUp}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-2xl bg-card p-7 border border-border shadow-card-soft hover:shadow-elegant transition-smooth"
                >
                  <div className="h-14 w-14 rounded-xl bg-gradient-brand grid place-items-center shadow-elegant">
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold">{a.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{a.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </motion.section>

      {/* ANALYSIS */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer}
        className="py-24"
      >
        <div className="container grid lg:grid-cols-12 gap-12 items-start">
          <motion.div variants={fadeInLeft} className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-mid">
              {t<string>("home.analysis.eyebrow")}
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              {t<string>("home.analysis.title")}
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">{t<string>("home.analysis.p1")}</p>
            <p className="mt-4 text-muted-foreground leading-relaxed">{t<string>("home.analysis.p2")}</p>
          </motion.div>
          <motion.div variants={staggerContainer} className="lg:col-span-7 grid gap-5">
            {messages.home.analysis.points.map((p: any, i: number) => {
              const Icons = [TrendingUp, Globe, Handshake];
              const Icon = Icons[i % Icons.length];
              return (
                <motion.div
                  key={i}
                  variants={fadeInRight}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                  className="group flex gap-5 rounded-2xl bg-card border border-border p-6 shadow-card-soft hover:shadow-elegant transition-smooth"
                >
                  <div className="h-14 w-14 shrink-0 rounded-xl bg-gradient-brand grid place-items-center shadow-elegant">
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold">{p.title}</h3>
                    <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </motion.section>
      {/* Sectores Abrangidos pelos nossos Servicos */}
            <SectorsSection />
      {/* TEAM - Com foto no lado esquerdo */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer}
        className="py-24 bg-gradient-soft"
      >
        <div className="container grid lg:grid-cols-2 gap-14 items-center">
          <motion.div 
            variants={fadeInLeft}
            className="relative order-1"
          >
            <div className="absolute -inset-4 bg-gradient-brand rounded-3xl opacity-20 blur-2xl" />
            <div className="relative rounded-3xl overflow-hidden shadow-elegant">
              <img 
                src={teamPhoto} 
                alt="Equipe Moz AMW" 
                className="w-full h-auto object-cover rounded-3xl"
              />
            </div>
          </motion.div>
          <motion.div 
            variants={fadeInRight}
            className="order-2"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-brand-mid">
              {t<string>("home.team.eyebrow")}
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              {t<string>("home.team.title")}
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">{t<string>("home.team.p1")}</p>
            <p className="mt-4 text-muted-foreground leading-relaxed">{t<string>("home.team.p2")}</p>
            <p className="mt-4 text-muted-foreground leading-relaxed">{t<string>("home.team.p3")}</p>
            
            {/* Stats dentro da seção team */}
            <div className="mt-8 grid grid-cols-4 gap-4">
              <div>
                <div className="font-display text-3xl font-extrabold text-brand-deep">+50</div>
                <div className="text-xs text-muted-foreground mt-1">{locale === "pt" ? "Profissionais" : "Professionals"}</div>
              </div>
              <div>
                <div className="font-display text-3xl font-extrabold text-brand-deep">10+</div>
                <div className="text-xs text-muted-foreground mt-1">{locale === "pt" ? "Anos" : "Years"}</div>
              </div>
              <div>
                <div className="font-display text-3xl font-extrabold text-brand-deep">6</div>
                <div className="text-xs text-muted-foreground mt-1">{locale === "pt" ? "Áreas" : "Areas"}</div>
              </div>
              <div>
                <div className="font-display text-3xl font-extrabold text-brand-deep">24/7</div>
                <div className="text-xs text-muted-foreground mt-1">{locale === "pt" ? "Suporte" : "Support"}</div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* PARTNER + GOALS */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer}
        className="py-24"
      >
        <div className="container">
          <motion.div variants={fadeInLeft} className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-mid">
              {t<string>("home.partner.eyebrow")}
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              {t<string>("home.partner.title")}
            </h2>
          </motion.div>
          <motion.div variants={staggerContainer} className="mt-12 grid lg:grid-cols-3 gap-6">
            {[t<string>("home.partner.p1"), t<string>("home.partner.p2"), t<string>("home.partner.p3")].map((text, i) => (
              <motion.p key={i} variants={fadeInUp} className="text-muted-foreground leading-relaxed">
                {text}
              </motion.p>
            ))}
          </motion.div>

          <motion.div 
            variants={fadeInUp}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.2 }}
            className="mt-14 rounded-3xl bg-gradient-soft border border-border p-8 sm:p-12"
          >
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-xl bg-gradient-brand grid place-items-center shadow-elegant">
                <Target className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-display text-2xl font-bold">{t<string>("home.partner.goalsTitle")}</h3>
            </div>
            <ul className="mt-8 grid md:grid-cols-2 gap-5">
              {messages.home.partner.goals.map((g: string, i: number) => (
                <motion.li 
                  key={i} 
                  variants={fadeInUp}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                  className="flex gap-4 rounded-2xl bg-card border border-border p-6 shadow-card-soft"
                >
                  <CheckCircle2 className="h-6 w-6 text-brand-mid shrink-0 mt-0.5" />
                  <span className="text-sm leading-relaxed">{g}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </motion.section>

      {/* FINAL CTA */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
        className="py-24"
      >
        <div className="container">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
            className="relative overflow-hidden rounded-3xl bg-gradient-brand p-10 sm:p-14 lg:p-20 shadow-elegant"
          >
            <div className="absolute -top-20 -right-20 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-brand-light/30 blur-3xl" />
            <div className="relative grid lg:grid-cols-2 gap-10 items-center text-white">
              <div>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
                  {t<string>("home.ctaFinal.title")}
                </h2>
                <p className="mt-4 text-white/85 text-lg">{t<string>("home.ctaFinal.subtitle")}</p>
              </div>
              <div className="flex flex-col sm:flex-row lg:justify-end gap-4">
                <Button asChild size="xl" className="bg-white text-brand-deep hover:bg-white/90 font-semibold">
                  <Link to="/contacto">{t<string>("home.ctaFinal.cta")} <ArrowRight /></Link>
                </Button>
                <Button asChild variant="outlineLight" size="xl">
                  <a href="tel:+258823332000"><Phone /> +258 82 339 9000</a>
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>
      <FAQSection />
      {/* <QuickCalculator /> */}
    </>
  );
};

export default Index;
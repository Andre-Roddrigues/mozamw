import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight, Award, Globe2, ShieldCheck, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { SEO } from "@/lib/seo";
import aboutTeam from "@/assets/about-team.jpg";
import imgIndustrial from "@/assets/cat-industrial.jpg";

const valueIcons = [ShieldCheck, Award, Globe2, Lightbulb];

const Sobre = () => {
  const { t, messages, locale } = useI18n();
  const stats = messages.about.stats;
  const values = messages.about.values.items;

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: t<string>("brand.name"),
    url: typeof window !== "undefined" ? window.location.origin : "",
    logo: typeof window !== "undefined" ? `${window.location.origin}/favicon.ico` : "",
    description: t<string>("about.seoDescription"),
    address: {
      "@type": "PostalAddress",
      streetAddress: "Av. Acordos de Lusaka, Q 03, casa Nº09",
      addressLocality: "Maputo",
      addressCountry: "MZ",
    },
    contactPoint: [
      { "@type": "ContactPoint", telephone: "+258823332000", contactType: "sales" },
      { "@type": "ContactPoint", telephone: "+258823388000", contactType: "customer support" },
    ],
  };

  return (
    <>
      <SEO
        title={t<string>("about.seoTitle")}
        description={t<string>("about.seoDescription")}
        path="/sobre"
        keywords="Lusaka Trade, sobre, empresa, Maputo, Moçambique, importação, exportação, viaturas, máquinas industriais, geradores"
        locale={locale === "pt" ? "pt_PT" : "en_US"}
        jsonLd={orgJsonLd}
      />

      {/* Hero */}
      <section className="relative py-24 bg-gradient-brand text-white overflow-hidden">
        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-brand-light/30 blur-3xl" />
        <div className="container relative">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur border border-white/20 text-xs font-semibold uppercase tracking-wider">
            {t<string>("about.hero.eyebrow")}
          </span>
          <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold max-w-4xl leading-[1.05]">
            {t<string>("about.hero.title")}
          </h1>
          <p className="mt-5 text-lg text-white/85 max-w-2xl">{t<string>("about.hero.subtitle")}</p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24">
        <div className="container grid lg:grid-cols-2 gap-14 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="absolute -inset-4 bg-gradient-brand rounded-3xl opacity-20 blur-2xl" />
            <img
              src={aboutTeam}
              alt={`${t<string>("brand.name")} — ${t<string>("about.story.title")}`}
              loading="lazy"
              width={1536}
              height={1024}
              className="relative rounded-3xl shadow-elegant w-full object-cover aspect-[4/3]"
            />
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              {t<string>("about.story.title")}
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed">{t<string>("about.story.p1")}</p>
            <p className="mt-4 text-muted-foreground leading-relaxed">{t<string>("about.story.p2")}</p>

            <div className="mt-10 grid grid-cols-2 gap-4">
              {stats.map((s, i) => (
                <div key={i} className="rounded-2xl bg-card border border-border p-5 shadow-card-soft">
                  <div className="font-display text-3xl font-extrabold text-brand-deep">{s.value}</div>
                  <div className="mt-1 text-xs text-muted-foreground uppercase tracking-wider">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gradient-soft">
        <div className="container grid md:grid-cols-2 gap-6">
          <article className="rounded-2xl bg-card border border-border p-8 shadow-card-soft">
            <h3 className="font-display text-2xl font-bold text-brand-deep">{t<string>("about.mission.title")}</h3>
            <p className="mt-4 text-muted-foreground leading-relaxed">{t<string>("about.mission.text")}</p>
          </article>
          <article className="rounded-2xl bg-gradient-brand text-white p-8 shadow-elegant">
            <h3 className="font-display text-2xl font-bold">{t<string>("about.vision.title")}</h3>
            <p className="mt-4 text-white/85 leading-relaxed">{t<string>("about.vision.text")}</p>
          </article>
        </div>
      </section>

      {/* Values */}
      <section className="py-24">
        <div className="container">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold">{t<string>("about.values.title")}</h2>
          </div>
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => {
              const Icon = valueIcons[i % valueIcons.length];
              return (
                <div
                  key={i}
                  className="rounded-2xl bg-card p-7 border border-border shadow-card-soft hover:shadow-elegant transition-smooth hover:-translate-y-1"
                >
                  <div className="h-14 w-14 rounded-xl bg-gradient-brand grid place-items-center shadow-elegant">
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold">{v.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24">
        <div className="container">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-brand p-10 sm:p-14 shadow-elegant">
            <div className="absolute -top-20 -right-20 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
            <div className="relative grid lg:grid-cols-2 gap-8 items-center text-white">
              <div>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold">
                  {t<string>("home.ctaFinal.title")}
                </h2>
                <p className="mt-3 text-white/85">{t<string>("home.ctaFinal.subtitle")}</p>
              </div>
              <div className="flex flex-wrap lg:justify-end gap-4">
                <Button asChild size="xl" className="bg-white text-brand-deep hover:bg-white/90 font-semibold">
                  <Link to="/contacto">{t<string>("about.cta")} <ArrowRight /></Link>
                </Button>
                <Button asChild variant="outlineLight" size="xl">
                  <Link to="/servicos">{t<string>("home.hero.ctaSecondary")} <ChevronRight /></Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <img src={imgIndustrial} alt="" hidden aria-hidden="true" />
    </>
  );
};

export default Sobre;

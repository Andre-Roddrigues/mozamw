import { useI18n } from "@/lib/i18n";
import { SEO } from "@/lib/seo";
import { Truck, Car, Factory, Sprout, Zap, KeyRound, Check, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import imgViaturas from "@/assets/cat-viaturas.jpg";
import imgCamioes from "@/assets/cat-camioes.jpg";
import imgIndustrial from "@/assets/cat-industrial.jpg";
import imgAgricola from "@/assets/cat-agricola.jpg";
import imgGeradores from "@/assets/cat-geradores.jpg";
import imgAluguer from "@/assets/cat-aluguer.jpg";

const serviceIcons: Record<string, React.ComponentType<any>> = {
  viaturas: Car, camioes: Truck, industrial: Factory,
  agricola: Sprout, geradores: Zap, aluguer: KeyRound,
};
const serviceImages: Record<string, string> = {
  viaturas: imgViaturas, camioes: imgCamioes, industrial: imgIndustrial,
  agricola: imgAgricola, geradores: imgGeradores, aluguer: imgAluguer,
};

const Servicos = () => {
  const { t, messages, locale } = useI18n();
  const services = messages.services.items;

  return (
    <>
      <SEO
        title={`${t<string>("services.title")} — ${t<string>("brand.name")}`}
        description={t<string>("services.subtitle")}
        path="/servicos"
        keywords="serviços, viaturas, camiões, equipamentos industriais, equipamentos agrícolas, geradores, aluguer de viaturas, Moçambique, Maputo"
        locale={locale === "pt" ? "pt_PT" : "en_US"}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: services.map((s: { title: string; short: string }, i: number) => ({
            "@type": "ListItem",
            position: i + 1,
            name: s.title,
            description: s.short,
          })),
        }}
      />

      {/* Page header */}
      <section className="relative py-20 bg-gradient-brand text-white overflow-hidden">
        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-brand-light/30 blur-3xl" />
        <div className="container relative">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold max-w-4xl">
            {t<string>("services.title")}
          </h1>
          <p className="mt-5 text-lg text-white/85 max-w-2xl">{t<string>("services.subtitle")}</p>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20">
        <div className="container space-y-24">
          {services.map((s, idx) => {
            const Icon = serviceIcons[s.key] ?? Car;
            const reverse = idx % 2 === 1;
            return (
              <article key={s.key} id={s.key} className="grid lg:grid-cols-2 gap-12 items-center scroll-mt-28">
                <div className={reverse ? "lg:order-2" : ""}>
                  <div className="relative">
                    <div className="absolute -inset-4 bg-gradient-brand rounded-3xl opacity-20 blur-2xl" />
                    <img
                      src={serviceImages[s.key]}
                      alt={s.title}
                      loading="lazy"
                      width={1024}
                      height={768}
                      className="relative rounded-2xl shadow-elegant w-full aspect-[4/3] object-cover"
                    />
                  </div>
                </div>
                <div className={reverse ? "lg:order-1" : ""}>
                  <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-primary/5 border border-primary/10">
                    <Icon className="h-5 w-5 text-brand-deep" />
                    <span className="text-xs font-bold uppercase tracking-widest text-brand-deep">
                      {String(idx + 1).padStart(2, "0")} · Categoria
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-3xl sm:text-4xl font-bold leading-tight">{s.title}</h2>
                  <p className="mt-4 text-muted-foreground leading-relaxed">{s.description}</p>

                  <div className="mt-8 grid sm:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-wider text-brand-mid mb-3">
                        {t<string>("services.benefitsLabel")}
                      </h3>
                      <ul className="space-y-2">
                        {s.benefits.map((b, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm">
                            <Check className="h-4 w-4 text-brand-light mt-0.5 shrink-0" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-wider text-brand-mid mb-3">
                        {t<string>("services.applicationsLabel")}
                      </h3>
                      <ul className="space-y-2">
                        {s.applications.map((a, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm">
                            <Check className="h-4 w-4 text-brand-light mt-0.5 shrink-0" />
                            <span>{a}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <Button asChild variant="hero" size="lg" className="mt-8">
                    <Link to="/contacto">{t<string>("nav.quote")} <ArrowRight /></Link>
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
};

export default Servicos;

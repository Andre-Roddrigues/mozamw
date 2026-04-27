import { Link } from "react-router-dom";
import { CheckCircle2, ArrowRight, Phone, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { SEO } from "@/lib/seo";

const Confirmacao = () => {
  const { t, locale } = useI18n();

  return (
    <>
      <SEO
        title={t<string>("confirmation.seoTitle")}
        description={t<string>("confirmation.seoDescription")}
        path="/confirmacao"
        locale={locale === "pt" ? "pt_PT" : "en_US"}
        noIndex
      />

      <section className="relative min-h-[80vh] flex items-center py-24 overflow-hidden bg-gradient-soft">
        <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-brand-light/20 blur-3xl" />

        <div className="container relative">
          <div className="max-w-2xl mx-auto text-center animate-fade-up">
            <div className="mx-auto h-24 w-24 rounded-full bg-gradient-brand grid place-items-center shadow-elegant">
              <CheckCircle2 className="h-12 w-12 text-white" strokeWidth={2.5} />
            </div>

            <h1 className="mt-8 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
              {t<string>("confirmation.title")}
            </h1>
            <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
              {t<string>("confirmation.subtitle")}
            </p>

            <p className="mt-10 text-sm font-semibold uppercase tracking-widest text-brand-mid">
              {t<string>("confirmation.next")}
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button asChild variant="hero" size="lg">
                <Link to="/servicos">
                  {t<string>("confirmation.actions.services")} <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/">
                  <Home /> {t<string>("confirmation.actions.home")}
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="tel:+258823332000">
                  <Phone /> {t<string>("confirmation.actions.call")}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Confirmacao;

import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X, Globe } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Header = () => {
  const { t, locale, setLocale } = useI18n();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  const links = [
    { to: "/", label: t<string>("nav.home") },
    { to: "/sobre", label: t<string>("nav.about") },
    { to: "/servicos", label: t<string>("nav.services") },
    { to: "/contacto", label: t<string>("nav.contact") },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-smooth",
        scrolled
          ? "bg-background/85 backdrop-blur-xl shadow-card-soft"
          : "bg-transparent text-brand"
      )}
    >
      <div className="container flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          {/* Logo com imagem do public */}
          <div className="relative h-18 w-16 rounded-xl grid place-items-center shadow-elegant transition-smooth group-hover:scale-105 overflow-hidden">
            <img 
              src="/imagens/mozamwlogo.png" 
              alt="AMW Logo" 
              className="h-full w-full object-cover"
            />
          </div>
          <div className="hidden sm:block leading-tight">
            <div className={cn(
              "font-display font-bold ", 
              scrolled 
              ? "text-primary" 
              : "text-white"
              )}>
                {t<string>("brand.name")}
                </div>
            <div className={cn(
              "text-[11px] uppercase tracking-wider", 
              scrolled 
              ? "text-primary" 
              : "text-white"
              )}>
              {t<string>("brand.tagline")}
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                cn(
                  "px-4 py-2 rounded-md text-sm font-medium transition-smooth",
                  isActive
                    ? "text-primary bg-primary/5"
                    : "text-foreground/80 hover:text-primary hover:bg-primary/5",
                    scrolled 
                    ? "text-foreground"
          : "text-white"
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setLocale(locale === "pt" ? "en" : "pt")}
            className="hidden sm:flex items-center gap-1.5 px-3 h-9 rounded-md border border-border bg-background hover:border-primary hover:text-primary transition-smooth text-sm font-semibold uppercase"
            aria-label="Switch language"
          >
            <Globe className="h-4 w-4" />
            {locale}
          </button>
          <Button asChild variant="hero" size="sm" className="hidden md:inline-flex">
            <Link to="/contacto">{t<string>("nav.quote")}</Link>
          </Button>
          <button
            className="lg:hidden p-2 text-foreground"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-background/95 backdrop-blur-xl animate-fade-in">
          <div className="container py-4 flex flex-col gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  cn(
                    "px-4 py-3 rounded-md text-base font-medium",
                    isActive ? "text-primary bg-primary/5" : "text-foreground/80"
                  )
                }
              >
                {l.label}
              </NavLink>
            ))}
            <button
              onClick={() => setLocale(locale === "pt" ? "en" : "pt")}
              className="mt-2 flex items-center gap-2 px-4 py-3 rounded-md border border-border text-sm font-semibold uppercase w-fit"
            >
              <Globe className="h-4 w-4" />
              {locale === "pt" ? "English" : "Português"}
            </button>
            <Button asChild variant="hero" className="mt-2">
              <Link to="/contacto">{t<string>("nav.quote")}</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Instagram } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export const Footer = () => {
  const { t, messages } = useI18n();
  const services = messages.services.items;

  return (
    <footer className="relative mt-24 bg-gradient-to-br from-[hsl(217_70%_14%)] via-[hsl(217_66%_18%)] to-[hsl(192_60%_22%)] text-white">
      <div className="container py-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-11 w-11 rounded-xl bg-white/10 backdrop-blur grid place-items-center font-display font-extrabold">
              LT
            </div>
            <div>
              <div className="font-display font-bold">{t<string>("brand.name")}</div>
              <div className="text-[11px] uppercase tracking-wider text-white/60">
                {t<string>("brand.tagline")}
              </div>
            </div>
          </div>
          <p className="text-sm text-white/70 leading-relaxed">{t<string>("footer.about")}</p>

          <div className="mt-6">
            <h4 className="text-[11px] uppercase tracking-wider text-white/60 mb-3">{t<string>("footer.social")}</h4>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/moza.m.wmotors"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @moza.m.wmotors"
                className="h-10 w-10 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur grid place-items-center transition-smooth hover:-translate-y-0.5"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://www.tiktok.com/@moza.m.wmotors"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok @moza.m.wmotors"
                className="h-10 w-10 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur grid place-items-center transition-smooth hover:-translate-y-0.5"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden>
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43V8.83a8.16 8.16 0 0 0 4.77 1.52V6.91a4.85 4.85 0 0 1-1.84-.22z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-4">{t<string>("footer.quickLinks")}</h4>
          <ul className="space-y-2 text-sm text-white/75">
            <li><Link to="/" className="hover:text-brand-light transition-smooth">{t<string>("nav.home")}</Link></li>
            <li><Link to="/sobre" className="hover:text-brand-light transition-smooth">{t<string>("nav.about")}</Link></li>
            <li><Link to="/servicos" className="hover:text-brand-light transition-smooth">{t<string>("nav.services")}</Link></li>
            <li><Link to="/contacto" className="hover:text-brand-light transition-smooth">{t<string>("nav.contact")}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-4">{t<string>("footer.categories")}</h4>
          <ul className="space-y-2 text-sm text-white/75">
            {services.slice(0, 6).map((s) => (
              <li key={s.key}>
                <Link to="/servicos" className="hover:text-brand-light transition-smooth">{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-4">{t<string>("footer.contact")}</h4>
          <ul className="space-y-3 text-sm text-white/80">
            <li className="flex gap-3"><MapPin className="h-4 w-4 mt-0.5 text-brand-light shrink-0" />{t<string>("contact.info.addressValue")}</li>
            <li className="flex gap-3"><Phone className="h-4 w-4 mt-0.5 text-brand-light shrink-0" />
              <div className="flex flex-col">
                <a href="tel:+258823332000" className="hover:text-brand-light">+258 82 333 2000</a>
                <a href="tel:+258823388000" className="hover:text-brand-light">+258 82 338 8000</a>
                <a href="tel:+258823399000" className="hover:text-brand-light">+258 82 339 9000</a>
              </div>
            </li>
            <li className="flex gap-3"><Mail className="h-4 w-4 mt-0.5 text-brand-light shrink-0" />
              <a href="mailto:geral@lusakatrade.co.mz" className="hover:text-brand-light">geral@lusakatrade.co.mz</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container py-6 text-xs text-white/60 flex flex-col sm:flex-row justify-between gap-2">
          <span>© {new Date().getFullYear()} {t<string>("brand.name")}. {t<string>("footer.rights")}</span>
          <span>Maputo · Moçambique</span>
        </div>
      </div>
    </footer>
  );
};

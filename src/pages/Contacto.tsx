import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useI18n } from "@/lib/i18n";
import { SEO } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

// Fix default leaflet marker icon paths
const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [0, -34],
  shadowSize: [41, 41],
});

const POSITION: [number, number] = [-25.9692, 32.5732]; // Maputo approx

const Contacto = () => {
  const { t, locale } = useI18n();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const mapElementRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  const brandName = t<string>("brand.name");
  const addressValue = t<string>("contact.info.addressValue");

  useEffect(() => {
    if (!mapElementRef.current) return;

    const map = L.map(mapElementRef.current, {
      scrollWheelZoom: false,
    }).setView(POSITION, 15);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    L.marker(POSITION, { icon: markerIcon })
      .addTo(map)
      .bindPopup(`<strong>${brandName}</strong><br />${addressValue}`);

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [addressValue, brandName]);

  const schema = z.object({
    name: z.string().trim().min(2, t<string>("contact.form.errorMin")).max(100),
    email: z.string().trim().email(t<string>("contact.form.errorEmail")).max(255),
    phone: z.string().trim().min(6, t<string>("contact.form.errorMin")).max(30),
    message: z.string().trim().min(10, t<string>("contact.form.errorMin")).max(1000),
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      name: String(fd.get("name") || ""),
      email: String(fd.get("email") || ""),
      phone: String(fd.get("phone") || ""),
      message: String(fd.get("message") || ""),
    };
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      parsed.error.errors.forEach((er) => {
        if (er.path[0]) fieldErrors[String(er.path[0])] = er.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 600));
    (e.target as HTMLFormElement).reset();
    setSubmitting(false);
    navigate("/confirmacao");
  };

  const phones = ["+258 82 333 2000", "+258 82 338 8000", "+258 82 339 9000"];

  return (
    <>
      <SEO
        title={`${t<string>("contact.title")} — ${t<string>("brand.name")}`}
        description={t<string>("contact.subtitle")}
        path="/contacto"
        keywords="contacto Lusaka Trade, Maputo, orçamento, importação Moçambique, viaturas, geradores, aluguer"
        locale={locale === "pt" ? "pt_PT" : "en_US"}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: t<string>("contact.title"),
          url: typeof window !== "undefined" ? window.location.href : "",
        }}
      />

      <section className="relative py-20 bg-gradient-brand text-white overflow-hidden">
        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <div className="container relative">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold max-w-4xl">
            {t<string>("contact.title")}
          </h1>
          <p className="mt-5 text-lg text-white/85 max-w-2xl">{t<string>("contact.subtitle")}</p>
        </div>
      </section>

      <section className="py-20">
        <div className="container grid lg:grid-cols-5 gap-10">
          {/* Form */}
          <div className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="bg-card border border-border rounded-2xl shadow-card-soft p-8 sm:p-10"
              noValidate
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <Label htmlFor="name">{t<string>("contact.form.name")} *</Label>
                  <Input id="name" name="name" required maxLength={100} className="mt-2" />
                  {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
                </div>
                <div>
                  <Label htmlFor="email">{t<string>("contact.form.email")} *</Label>
                  <Input id="email" name="email" type="email" required maxLength={255} className="mt-2" />
                  {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="phone">{t<string>("contact.form.phone")} *</Label>
                  <Input id="phone" name="phone" type="tel" required maxLength={30} className="mt-2" />
                  {errors.phone && <p className="text-xs text-destructive mt-1">{errors.phone}</p>}
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="message">{t<string>("contact.form.message")} *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    rows={6}
                    required
                    maxLength={1000}
                    placeholder={t<string>("contact.form.messagePlaceholder")}
                    className="mt-2"
                  />
                  {errors.message && <p className="text-xs text-destructive mt-1">{errors.message}</p>}
                </div>
              </div>
              <Button type="submit" variant="hero" size="lg" className="mt-6 w-full sm:w-auto" disabled={submitting}>
                <Send /> {t<string>("contact.form.submit")}
              </Button>
            </form>
          </div>

          {/* Info */}
          <aside className="lg:col-span-2 space-y-4">
            <div className="bg-gradient-brand text-white rounded-2xl p-7 shadow-elegant">
              <h2 className="font-display text-xl font-bold">{t<string>("contact.info.title")}</h2>
              <ul className="mt-5 space-y-5 text-sm">
                <li className="flex gap-4">
                  <MapPin className="h-5 w-5 mt-0.5 text-brand-light shrink-0" />
                  <div>
                    <div className="font-semibold">{t<string>("contact.info.address")}</div>
                    <div className="text-white/85">{t<string>("contact.info.addressValue")}</div>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Phone className="h-5 w-5 mt-0.5 text-brand-light shrink-0" />
                  <div>
                    <div className="font-semibold">{t<string>("contact.info.phones")}</div>
                    <div className="flex flex-col text-white/85">
                      {phones.map((p) => (
                        <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="hover:text-white">{p}</a>
                      ))}
                    </div>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Mail className="h-5 w-5 mt-0.5 text-brand-light shrink-0" />
                  <div>
                    <div className="font-semibold">{t<string>("contact.info.email")}</div>
                    <a href="mailto:geral@lusakatrade.co.mz" className="text-white/85 hover:text-white">
                      geral@lusakatrade.co.mz
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Clock className="h-5 w-5 mt-0.5 text-brand-light shrink-0" />
                  <div>
                    <div className="font-semibold">{t<string>("contact.info.hours")}</div>
                    <div className="text-white/85">{t<string>("contact.info.hoursValue")}</div>
                  </div>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Map */}
      <section className="pb-24">
        <div className="container">
          <h2 className="font-display text-2xl font-bold mb-5">{t<string>("contact.mapTitle")}</h2>
          <div className="rounded-2xl overflow-hidden shadow-elegant border border-border h-[460px]">
            <div ref={mapElementRef} className="h-full w-full" aria-label={t<string>("contact.mapTitle")} />
          </div>
        </div>
      </section>
    </>
  );
};

export default Contacto;

import { useState } from "react";
import { motion, Variants } from "framer-motion";
import { Calculator, TrendingUp, Send, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
};

// Preços base em MZN (exemplo - ajuste conforme necessário)
const basePrices = {
  vehicle: 850000,
  truck: 2500000,
  industrial: 1800000,
  agricultural: 1200000,
  generator: 350000
};

const deliveryCosts = {
  maputo: 5000,
  south: 15000,
  center: 35000,
  north: 55000
};

export const QuickCalculator = () => {
  const { t, locale } = useI18n();
  const [equipmentType, setEquipmentType] = useState<string>("vehicle");
  const [quantity, setQuantity] = useState<number>(1);
  const [deliveryLocation, setDeliveryLocation] = useState<string>("maputo");
  const [calculated, setCalculated] = useState<boolean>(false);
  const [totalPrice, setTotalPrice] = useState<number>(0);

  const calculatePrice = () => {
    const basePrice = basePrices[equipmentType as keyof typeof basePrices];
    const deliveryCost = deliveryCosts[deliveryLocation as keyof typeof deliveryCosts];
    const total = (basePrice * quantity) + deliveryCost;
    setTotalPrice(total);
    setCalculated(true);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat(locale === "pt" ? "pt-MZ" : "en-MZ").format(price);
  };

  const getWhatsAppMessage = () => {
    const equipmentLabel = t<string>(`calculator.equipmentOptions.${equipmentType}`);
    const locationLabel = t<string>(`calculator.locationOptions.${deliveryLocation}`);
    return `${t("calculator.contactMessage")}\n\n${t("calculator.equipmentType")}: ${equipmentLabel}\n${t("calculator.quantity")}: ${quantity}\n${t("calculator.deliveryLocation")}: ${locationLabel}\n${t("calculator.total")}: ${formatPrice(totalPrice)} ${t("calculator.currency")}`;
  };

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={fadeInUp}
      className="py-24"
    >
      <div className="container">
        <div className="max-w-4xl mx-auto">
          <motion.div variants={fadeInUp} className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4">
              <Calculator className="h-4 w-4" />
              {locale === "pt" ? "Calculadora" : "Calculator"}
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold">
              {t("calculator.title")}
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              {t("calculator.subtitle")}
            </p>
          </motion.div>

          <div className="bg-card rounded-2xl border border-border p-6 md:p-8 shadow-elegant">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Equipment Type */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  {t("calculator.equipmentType")}
                </label>
                <select
                  value={equipmentType}
                  onChange={(e) => {
                    setEquipmentType(e.target.value);
                    setCalculated(false);
                  }}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="vehicle">{t("calculator.equipmentOptions.vehicle")}</option>
                  <option value="truck">{t("calculator.equipmentOptions.truck")}</option>
                  <option value="industrial">{t("calculator.equipmentOptions.industrial")}</option>
                  <option value="agricultural">{t("calculator.equipmentOptions.agricultural")}</option>
                  <option value="generator">{t("calculator.equipmentOptions.generator")}</option>
                </select>
              </div>

              {/* Quantity */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  {t("calculator.quantity")}
                </label>
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={quantity}
                  onChange={(e) => {
                    setQuantity(parseInt(e.target.value) || 1);
                    setCalculated(false);
                  }}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Delivery Location */}
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold mb-2">
                  {t("calculator.deliveryLocation")}
                </label>
                <select
                  value={deliveryLocation}
                  onChange={(e) => {
                    setDeliveryLocation(e.target.value);
                    setCalculated(false);
                  }}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="maputo">{t("calculator.locationOptions.maputo")}</option>
                  <option value="south">{t("calculator.locationOptions.south")}</option>
                  <option value="center">{t("calculator.locationOptions.center")}</option>
                  <option value="north">{t("calculator.locationOptions.north")}</option>
                </select>
              </div>
            </div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mt-8"
            >
              <Button
                onClick={calculatePrice}
                variant="hero"
                size="lg"
                className="w-full"
              >
                <TrendingUp className="mr-2 h-5 w-5" />
                {t("calculator.calculateButton")}
              </Button>
            </motion.div>

            {/* Result */}
            {calculated && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 p-6 rounded-xl bg-gradient-to-r from-primary/5 via-primary/10 to-primary/5 border border-primary/20"
              >
                <div className="text-center mb-4">
                  <h3 className="text-2xl font-bold text-primary">
                    {t("calculator.estimatedPrice")}
                  </h3>
                  <div className="mt-2">
                    <span className="text-4xl font-extrabold">
                      {formatPrice(totalPrice)} {t("calculator.currency")}
                    </span>
                  </div>
                  <div className="mt-2 text-sm text-muted-foreground">
                    {t("calculator.basePrice")}: {formatPrice(basePrices[equipmentType as keyof typeof basePrices])} {t("calculator.currency")}<br />
                    {t("calculator.deliveryCost")}: {formatPrice(deliveryCosts[deliveryLocation as keyof typeof deliveryCosts])} {t("calculator.currency")}
                  </div>
                  <p className="mt-3 text-xs text-muted-foreground">
                    {t("calculator.priceNote")}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
                  <Button asChild variant="default" className="flex-1">
                    <Link to="/contacto">
                      {t("calculator.requestQuote")} <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="flex-1">
                    <a
                      href={`https://wa.me/258823332000?text=${encodeURIComponent(getWhatsAppMessage())}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Send className="mr-2 h-4 w-4" />
                      WhatsApp
                    </a>
                  </Button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </motion.section>
  );
};
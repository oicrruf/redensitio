import { formatUSD } from "./money";
import { basicInstallationScope, complexInstallationScope, kitPurchase, locationPricing, subscriptionPayment, totalConfirmation } from "./installation";
import { priceByAddress } from "./plans";
import { calculateEstimate, type Quote } from "./quote";

export const quoteLineLabels = {
  base: "Instalación base",
  kit: "Kit",
  travel: "Visita técnica y desplazamiento",
  firstMonth: "Primer mes",
};

export function quoteLineText(line: ReturnType<typeof calculateEstimate>["lines"][keyof typeof quoteLineLabels]): string {
  switch (line.status) {
    case "priced": return formatUSD(line.amountUSD);
    case "available": return "Ya disponible";
    case "excluded": return "No aplica";
    case "external-purchase": return "Precio según Starlink";
    case "by-location": return locationPricing;
    case "pending": return "Por confirmar";
  }
}

export function buildQuoteMessage(quote: Quote, selectionSummary: string, locationURL: string | null = null): string {
  const estimate = calculateEstimate(quote);
  return [
    "Hola, quiero cotizar una instalación con Red en Sitio.",
    selectionSummary,
    ...(locationURL ? [`Punto de referencia: ${locationURL}`] : []),
    "",
    `${estimate.partial ? "Estimado parcial" : "Estimado inicial"}: ${formatUSD(estimate.initialUSD)}`,
    ...Object.keys(quoteLineLabels).map((name) => {
      const key = name as keyof typeof quoteLineLabels;
      return `${quoteLineLabels[key]}: ${quoteLineText(estimate.lines[key])}`;
    }),
    ...(estimate.monthlyUSD !== null
      ? [`Mensualidad de referencia: ${formatUSD(estimate.monthlyUSD)}/mes`]
      : quote.planId ? [`Mensualidad: ${priceByAddress}`] : []),
    basicInstallationScope,
    complexInstallationScope,
    ...(estimate.lines.kit.status === "external-purchase" ? [kitPurchase] : []),
    subscriptionPayment,
    ...(estimate.partial ? [totalConfirmation] : []),
  ].join("\n");
}

export function quoteWhatsAppURL(message: string): string {
  return `https://wa.me/50378590168?text=${encodeURIComponent(message)}`;
}

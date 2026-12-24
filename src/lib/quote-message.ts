import { formatUSD } from "./money";
import { locationPricing } from "./installation";
import type { calculateEstimate } from "./quote";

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

export function buildQuoteMessage(selectionSummary: string, locationURL: string | null = null): string {
  return [
    "Hola, quisiera solicitar una inspección para instalar Starlink.",
    selectionSummary,
    ...(locationURL ? [`Punto de referencia: ${locationURL}`] : []),
  ].join("\n");
}

export function quoteWhatsAppURL(message: string): string {
  return `https://wa.me/50378590168?text=${encodeURIComponent(message)}`;
}

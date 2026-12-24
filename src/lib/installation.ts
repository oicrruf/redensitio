import { createQuote, type Quote } from "./quote";

export const baseInstallationUSD = 200;
export const basicInstallationScope = "Incluye mano de obra y materiales básicos.";
export const complexInstallationScope = "El alcance y el costo de una instalación compleja se definen en la visita técnica.";
export const totalConfirmation = "Confirmamos el total después de revisar la ubicación y realizar la visita técnica si aplica.";
export const locationPricing = "Consultar según ubicación";
export const kitPurchase = "Si necesitás un kit, lo comprás directamente con Starlink.";
export const subscriptionPayment = "Elegís tu plan y gestionás la mensualidad directamente con Starlink.";

export function createInstallationQuote(): Quote {
  return {
    ...createQuote(baseInstallationUSD),
    firstMonthApplies: false,
    kitPurchasedSeparately: true,
    travelPricedByLocation: true,
  };
}

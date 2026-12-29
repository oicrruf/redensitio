import { createQuote, type Quote } from "./quote";

export const baseInstallationUSD = 200;
export const basicInstallationScope = "Incluye mano de obra y materiales básicos.";
export const complexInstallationScope = "El alcance y el costo de una instalación compleja se definen en la visita técnica.";
export const totalConfirmation = "Confirmamos el total después de revisar la ubicación y realizar la visita técnica si aplica.";
export const locationPricing = "Consultar según ubicación";
export const equipmentGuidance = "Podés solicitar la inspección con o sin equipo propio. Si ya tenés el kit, indicalo en el cotizador.";
export const materialApproval = "En la inspección definimos qué materiales hacen falta. Te pasamos la propuesta y los compramos después de que la aprobés.";
export const subscriptionPayment = "Elegís tu plan y gestionás la mensualidad directamente con Starlink.";

export function createInstallationQuote(): Quote {
  return {
    ...createQuote(baseInstallationUSD),
    firstMonthApplies: false,
    travelPricedByLocation: true,
  };
}

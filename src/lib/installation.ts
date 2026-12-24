import { createQuote } from "./quote";

export const baseInstallationUSD = 200;
export const basicInstallationScope = "Incluye mano de obra y materiales básicos.";
export const complexInstallationScope = "El alcance y el costo de una instalación compleja se definen en la visita técnica.";
export const subscriptionPayment = "Elegís tu plan y gestionás la mensualidad directamente con Starlink.";

export function createInstallationQuote() {
  return { ...createQuote(baseInstallationUSD), firstMonthApplies: false };
}

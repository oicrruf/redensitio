export const planReferenceDate = "2026-12-14";

export const plans = [
  { id: "residencial-100", name: "Residencial 100 Mbps", monthlyUSD: 45, detail: "Dirección fija, en zonas seleccionadas." },
  { id: "residencial-max", name: "Residencial Max", monthlyUSD: 70, detail: "Dirección fija con mayor demanda." },
  { id: "itinerante-100", name: "Itinerante 100 GB", monthlyUSD: 55, detail: "Para mover la antena. Velocidad reducida al pasar 100 GB." },
  { id: "itinerante-ilimitado", name: "Itinerante Ilimitado", monthlyUSD: 105, detail: "Datos ilimitados para viajar con el equipo." },
] as const;

export function findPlan(id: string | null) {
  return plans.find((plan) => plan.id === id);
}

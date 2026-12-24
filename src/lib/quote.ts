export type Property = "propia" | "alojamiento" | "negocio";
export type Equipment = "propio" | "compra" | "asesoria";

export interface QuoteSelection {
  property: Property | null;
  department: string | null;
  equipment: Equipment | null;
  planId: string | null;
}

type Amounts = {
  baseUSD: number | null;
  kitUSD: number | null;
  travelUSD: number | null;
  firstMonthUSD: number | null;
  monthlyUSD: number | null;
};

export type Quote = QuoteSelection & Amounts & {
  firstMonthApplies: boolean;
  kitPurchasedSeparately?: boolean;
  travelPricedByLocation?: boolean;
};

export function createQuote(baseUSD: number | null): Quote {
  return {
    property: null,
    department: null,
    equipment: null,
    planId: null,
    baseUSD,
    kitUSD: null,
    travelUSD: null,
    firstMonthUSD: null,
    monthlyUSD: null,
    firstMonthApplies: true,
  };
}

export function updateSelection(current: Quote, next: Partial<QuoteSelection>): Quote {
  const updated = { ...current, ...next };

  if (updated.equipment !== current.equipment) updated.kitUSD = null;
  if (updated.department !== current.department || updated.property !== current.property) {
    updated.travelUSD = null;
  }
  if (updated.planId !== current.planId) {
    updated.firstMonthUSD = null;
    updated.monthlyUSD = null;
  }

  return updated;
}

type EstimateLine =
  | { status: "priced"; amountUSD: number }
  | { status: "pending" | "available" | "excluded" | "external-purchase" | "by-location" };

function price(amountUSD: number | null): EstimateLine {
  return amountUSD === null ? { status: "pending" } : { status: "priced", amountUSD };
}

export function calculateEstimate(quote: Quote) {
  const lines = {
    base: price(quote.baseUSD),
    kit: quote.equipment === "propio"
      ? { status: "available" }
      : quote.kitPurchasedSeparately ? { status: "external-purchase" } : price(quote.kitUSD),
    travel: quote.travelUSD === null && quote.travelPricedByLocation
      ? { status: "by-location" } : price(quote.travelUSD),
    firstMonth: quote.firstMonthApplies ? price(quote.firstMonthUSD) : { status: "excluded" },
  } satisfies Record<string, EstimateLine>;

  const initialCents = Object.values(lines).reduce(
    (total, line) => total + (line.status === "priced" ? Math.round(line.amountUSD * 100) : 0),
    0,
  );

  return {
    lines,
    initialUSD: initialCents / 100,
    monthlyUSD: quote.planId ? quote.monthlyUSD : null,
    partial: Object.values(lines).some((line) => line.status === "pending" || line.status === "by-location"),
  };
}

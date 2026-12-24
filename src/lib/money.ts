const usdNumber = new Intl.NumberFormat("es-SV", {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export function formatUSD(amount: number): string {
  return `US$${usdNumber.format(amount)}`;
}

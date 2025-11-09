export function formatCurrency(amount: number, currency: string): string {
  const symbols: Record<string, string> = {
    USD: "$",
    EUR: "€",
    GBP: "£",
    JPY: "¥",
    CAD: "C$",
  }

  const symbol = symbols[currency] || "$"
  return `${symbol}${amount.toFixed(2)}`
}


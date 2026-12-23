const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export function formatPrice(priceInCents: number) {
  return brl.format(priceInCents / 100);
}

const dateFormatter = new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeZone: "UTC" });

export function formatDate(isoDate: string) {
  return dateFormatter.format(new Date(isoDate));
}

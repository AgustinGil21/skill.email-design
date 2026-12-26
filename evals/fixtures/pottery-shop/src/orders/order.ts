export type Order = {
  number: string; // BL-1093
  locale: 'es-MX' | 'en-US';
  customer: { firstName?: string; email: string };
  lines: { title: string; quantity: number; unitPrice: number }[];
  currency: 'MXN' | 'USD';
  shipping: number;
  total: number;
  shipsOn: string; // ISO date of the next Tuesday or Friday
  estimatedDelivery?: { from: string; to: string };
  address: { line1: string; line2?: string; city: string; region: string; postalCode: string; country: string };
};

export const websiteQuoteOptions = ['New website', 'Website redesign'] as const;
export const quoteOptions = [...websiteQuoteOptions, 'Branding & design', 'Photography & video', 'Printing', 'Something else'] as const;

export function quoteLink(service: (typeof quoteOptions)[number]) {
  return `/contact?service=${encodeURIComponent(service)}`;
}

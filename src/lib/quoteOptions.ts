export const quoteOptions = ['New website', 'Website redesign', 'Branding & design', 'Photography & video', 'Printing', 'Something else'] as const;

export function quoteLink(service: (typeof quoteOptions)[number]) {
  return `/contact?service=${encodeURIComponent(service)}`;
}

export const websitePackages = [
  {
    id: 'starter',
    name: 'Starter Website',
    title: 'Make it easy to find and contact you.',
    quoteLabel: 'Get a Starter quote',
    price: 350000,
    pages: 4,
    recommended: false,
    description: 'Choose this if customers usually call or WhatsApp you and just need a clear place to see what you offer.',
    includes: ['Up to 4 pages', 'Mobile-friendly design and basic search setup', 'A clear contact route: phone, WhatsApp or a simple form'],
  },
  {
    id: 'business',
    name: 'Business Website',
    title: 'Get inquiries you can actually quote.',
    quoteLabel: 'Get a Business quote',
    price: 550000,
    pages: 6,
    recommended: true,
    description: 'Choose this if you’re always asking customers for more details. Give each key service its own space, then collect what you need up front.',
    includes: ['Up to 6 pages, with space for key services', 'A tailored inquiry or quote form sent to your inbox', 'Basic website analytics setup'],
  },
  {
    id: 'self-editing',
    name: 'Business Website + Self-Editing',
    title: 'Make your own updates after launch.',
    quoteLabel: 'Get a Self-Editing quote',
    price: 850000,
    pages: 9,
    recommended: false,
    description: 'Choose this if your services or portfolio change often. Update the sections we set up for you, even if it’s just you running the business.',
    includes: ['Everything in Business, with up to 9 pages total', 'An editor for agreed sections, such as services and projects', 'One handover session to learn how to make updates'],
  },
] as const;

export function formatStartingPrice(price: number) {
  return 'RWF ' + new Intl.NumberFormat('en').format(price);
}

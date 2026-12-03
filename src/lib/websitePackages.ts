export const websitePackages = [
  {
    id: 'starter',
    name: 'Starter Website',
    title: 'Give customers a place to find you.',
    price: 350000,
    pages: 4,
    recommended: false,
    description: 'A professional website for businesses that need to explain what they do and make it easy to get in touch.',
    includes: ['Up to 4 pages', 'Mobile-friendly design and basic search setup', 'A clear contact route: phone, WhatsApp or a simple form'],
  },
  {
    id: 'business',
    name: 'Business Website',
    title: 'Get more useful inquiries.',
    price: 550000,
    pages: 6,
    recommended: true,
    description: 'Give customers enough detail about your services to send you a useful inquiry, not just a “how much?” message.',
    includes: ['Up to 6 pages, with space for key services', 'A tailored inquiry or quote form sent to your inbox', 'Basic website analytics setup'],
  },
  {
    id: 'self-editing',
    name: 'Business Website + Self-Editing',
    title: 'Keep your site up to date yourself.',
    price: 850000,
    pages: 9,
    recommended: false,
    description: 'For businesses that add services, publish projects, or regularly need to make updates without calling a developer.',
    includes: ['Everything in Business, with up to 9 pages total', 'An editor for agreed sections, such as services and projects', 'One handover session to learn how to make updates'],
  },
] as const;

export function formatStartingPrice(price: number) {
  return 'RWF ' + new Intl.NumberFormat('en').format(price);
}

export const portfolioGroups = ['Websites', 'Branding & Design', 'Photography & Video'] as const;
export type PortfolioGroup = (typeof portfolioGroups)[number];
const prefix = 'portfolio:';

export function getPortfolioGroup(category: string, tags: string[]): PortfolioGroup | null {
  const explicit = tags.find((tag) => tag.startsWith(prefix))?.slice(prefix.length);
  const selected = portfolioGroups.find((group) => group === explicit);
  if (selected) return selected;
  const text = [category, ...tags].join(' ');
  if (/\b(websites?|web design|web development|e-?commerce)\b/i.test(text)) return 'Websites';
  if (/\b(branding|graphic design|brand identity|logo design|print design)\b/i.test(text)) return 'Branding & Design';
  if (/\b(photography|videography|video|photo)\b/i.test(text)) return 'Photography & Video';
  return null;
}

export const regularProjectTags = (tags: string[]) => tags.filter((tag) => !tag.startsWith(prefix));

export function setPortfolioGroup(tags: string[], group: unknown) {
  const clean = regularProjectTags(tags);
  return portfolioGroups.some((option) => option === group) ? [...clean, prefix + group] : clean;
}

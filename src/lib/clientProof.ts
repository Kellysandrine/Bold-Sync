export const approvedClientLogos = [
  { name: 'Kigali International Community School', image: '/images/clients/kics-master.webp' },
  { name: 'Longhorn Freight', image: '/images/clients/longhorn-freight-fitted.svg' },
  { name: 'Fuureshiii Meats', image: '/images/clients/fuureshiii-meats-fitted.svg' },
  { name: 'KRAFT', image: '/images/clients/kraft-fitted.svg' },
  { name: 'Hano Media', image: '/images/clients/hano-media-fitted.svg' },
  { name: 'Kivu Swift Forwarders', image: '/images/clients/kivu-swift-forwarders-fitted.svg' },
  { name: 'World Intermedia Network', image: '/images/clients/win-fitted.svg' },
  { name: 'MASS Tech Ltd', image: '/images/clients/mass-tech-master.webp' },
] as const;

const normaliseName = (name: string) => name.toLowerCase().replace(/[^a-z]/g, '');

export function clientProof(name: string) {
  const key = normaliseName(name);
  return approvedClientLogos.find((logo) => normaliseName(logo.name) === key);
}

export const approvedClientLogos = [
  { name: 'Kigali International Community School', image: '/images/clients/kics.svg' },
  { name: 'Longhorn Freight', image: '/images/clients/longhorn-freight.svg' },
  { name: 'Fuureshiii Meats', image: '/images/clients/fuureshiii-meats.svg' },
  { name: 'KRAFT', image: '/images/clients/kraft.svg' },
  { name: 'Hano Media', image: '/images/clients/hano-media.svg' },
  { name: 'Kivu Swift Forwarders', image: '/images/clients/kivu-swift-forwarders.svg' },
  { name: 'World Intermedia Network', image: '/images/clients/win.svg' },
  { name: 'MASS Tech Ltd', image: '/images/clients/mass-tech.svg' },
] as const;

const normaliseName = (name: string) => name.toLowerCase().replace(/[^a-z]/g, '');

export function clientProof(name: string) {
  const key = normaliseName(name);
  return approvedClientLogos.find((logo) => normaliseName(logo.name) === key);
}

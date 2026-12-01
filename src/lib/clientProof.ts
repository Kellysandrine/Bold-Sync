const approvedLogos = {
  worldintermedianetwork: { slug: 'world-intermedia-network', image: '/images/clients/win.webp' },
  masstechltd: { slug: 'mass-tech-ltd', image: '/images/clients/mass-tech.webp' },
};

export function clientProof(name: string) {
  return approvedLogos[name.toLowerCase().replace(/[^a-z]/g, '') as keyof typeof approvedLogos];
}

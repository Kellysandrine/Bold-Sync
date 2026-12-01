export function parseVimeoUrl(value?: string) {
  try {
    const url = new URL(value?.trim() ?? '');
    if (url.protocol !== 'https:' || url.username || url.password || url.port) return null;
    const isPlayer = url.hostname === 'player.vimeo.com';
    if (!isPlayer && url.hostname !== 'vimeo.com' && url.hostname !== 'www.vimeo.com') return null;
    const match = url.pathname.match(isPlayer ? /^\/video\/(\d+)\/?$/ : /^\/(\d+)(?:\/([a-zA-Z0-9]+))?\/?$/);
    if (!match) return null;
    const [, id, pathHash] = match;
    const hash = url.searchParams.get('h') || pathHash || '';
    if (hash && !/^[a-zA-Z0-9]+$/.test(hash)) return null;

    const embed = new URL(`https://player.vimeo.com/video/${id}`);
    if (hash) embed.searchParams.set('h', hash);
    embed.searchParams.set('autoplay', '1');
    embed.searchParams.set('dnt', '1');
    return { embed: embed.href, watch: `https://vimeo.com/${id}${hash ? '/' + hash : ''}` };
  } catch {
    return null;
  }
}

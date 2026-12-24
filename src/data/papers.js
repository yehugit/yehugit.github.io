import raw from './papers.json';

export const papers = raw;
export const topics = ['Film', 'Retail', 'Pricing and auctions', 'Advertising', 'Consumer choice', 'Reviews and social media', 'Cars and online search'];

// Page ranges are stored with plain hyphens and shown with en dashes.
export const dash = (s) => s.replace(/(\d)-(\d)/g, '$1\u2013$2').replace(/(\d)-$/, '$1\u2013');
// Straight quotes are stored; curly quotes are shown.
export const curl = (s) => s
  .replace(/--/g, '\u2014')
  .replace(/(^|[\s(\[])"/g, '$1\u201c').replace(/"/g, '\u201d')
  .replace(/'/g, '\u2019')
  .replace(/(\d)-(\d)/g, '$1\u2013$2');
export const joinNames = (a) => a.length < 3 ? a.join(' and ') : a.slice(0, -1).join(', ') + ', and ' + a[a.length - 1];
const lastFirst = (n) => { const p = n.split(' '); const last = p.pop(); return `${last}, ${p.join(' ')}`; };

export function citation(p) {
  const [first, ...rest] = p.authors;
  const names = rest.length === 0 ? lastFirst(first)
    : `${[lastFirst(first), ...rest.slice(0, -1)].join(', ')}${rest.length > 1 ? ',' : ''} and ${rest[rest.length - 1]}`;
  const end = p.title.endsWith('?') ? '' : ',';
  return `${names} (${p.year}), \u201c${curl(p.title)}${end}\u201d ${p.journal}, ${dash(p.where)}.`;
}

export function bibtex(p) {
  const key = p.authors[0].split(' ').pop().toLowerCase() + p.year + p.slug.split('-')[0];
  const m = p.where.match(/^(\d+)(?: \((\d+)\))?(?:, (.+))?$/);
  const f = [['title', `{${p.title}}`], ['author', p.authors.map(lastFirst).join(' and ')], ['journal', p.journal], ['year', String(p.year)]];
  if (m) { f.push(['volume', m[1]]); if (m[2]) f.push(['number', m[2]]); if (m[3]) f.push(['pages', m[3].replace('-', '--')]); }
  else f.push(['note', p.where]);
  return `@article{${key},\n${f.map(([k, v]) => `  ${k} = {${v}}`).join(',\n')}\n}\n`;
}

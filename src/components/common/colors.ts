const TAG_COLORS: Record<string, string> = {
  solidworks: '#B24C63',
  python: '#5981ca',
  altium: '#F08A4B',
  javascript: '#DBD56E',
  react: '#02b875',
  django: '#70a0d1',
  typescript: '#64a0db',
};

const DEFAULT_COLOR = 'grey';

export function getTagColor(type: string) {
  const key = type.toLowerCase().replace(/[^a-z]/gi, '');
  return TAG_COLORS[key] ?? DEFAULT_COLOR;
}

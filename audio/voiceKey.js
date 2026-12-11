/**
 * Stable keys for voice recordings.
 *
 * Recordings are matched by the spoken text, not by list position, so adding or
 * reordering phrases never breaks an existing recording. The language prefix
 * keeps e.g. Amharic "Selam" and Harari "Selam" as separate takes.
 */
export function makeVoiceKey(language, text) {
  const normalized = String(text || '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[’'`]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '');

  return `${language || 'unknown'}:${normalized || 'untitled'}`;
}

export function splitVoiceKey(key) {
  const index = String(key || '').indexOf(':');
  if (index === -1) return { language: 'unknown', slug: key };
  return {
    language: key.slice(0, index),
    slug: key.slice(index + 1),
  };
}

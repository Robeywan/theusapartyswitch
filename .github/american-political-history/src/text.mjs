export function normalize(text) {
  return String(text ?? '').normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase()
    .replace(/[’']/gu, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

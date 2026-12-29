// Search/preview summary: the post's own opening words, never new text.
export function summary(body = '', max = 160) {
  const paras = body
    .replace(/<style[\s\S]*?<\/style>/g, '')
    .replace(/<[^>]+>/g, '')
    .split(/\r?\n\s*\r?\n/)
    .map((p) =>
      p
        .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
        .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
        .replace(/[*`]/g, '')
        .replace(/\s+/g, ' ')
        .trim()
    )
    .filter(Boolean);
  let text = '';
  for (const p of paras) {
    text = text ? `${text} ${p}` : p;
    if (text.length >= 80) break;
  }
  if (text.length <= max) return text;
  return text.slice(0, max - 1).replace(/\s+\S*$/, '').replace(/[,;:.\-\s]+$/, '') + '…';
}

// First image in the post, used as the link-preview picture.
export function firstImage(body = '') {
  const m = body.match(/<img[^>]*\ssrc="(\/[^"]+)"/);
  return m ? m[1] : undefined;
}

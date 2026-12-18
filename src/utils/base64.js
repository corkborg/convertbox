export function encodeBase64(text) {
  const bytes = new TextEncoder().encode(text);
  const chunks = [];
  for (let start = 0; start < bytes.length; start += 8192) {
    chunks.push(String.fromCharCode(...bytes.subarray(start, start + 8192)));
  }
  return btoa(chunks.join(''));
}

export function decodeBase64(text) {
  let binary;
  try {
    binary = atob(text);
  } catch {
    throw new Error('無効なBase64文字列です');
  }

  const bytes = Uint8Array.from(binary, character => character.charCodeAt(0));
  try {
    return new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes);
  } catch {
    throw new Error('無効なUTF-8データです');
  }
}

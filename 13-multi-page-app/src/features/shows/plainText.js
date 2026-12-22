// Summaries arrive as HTML. We only want the words, so parse and read the text.
// This never inserts the API's HTML into our page.
export function plainText(html) {
  if (!html) return '';
  return new DOMParser().parseFromString(html, 'text/html').body.textContent.trim();
}

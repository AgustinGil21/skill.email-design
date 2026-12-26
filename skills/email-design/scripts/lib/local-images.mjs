import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

// Previews are written and captured in other folders, so images next to the email need an absolute file address.
export function localImages(html, folder) {
  return html.replace(/(<img\b[^>]*?\ssrc=")(?![a-z][a-z0-9+.-]*:|\/\/|#|\{|\[|%|")([^"]+)"/gi, (_, before, path) => `${before}${pathToFileURL(resolve(folder, path)).href}"`);
}

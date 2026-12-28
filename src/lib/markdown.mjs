// Small fixes for what the CMS editor can save. Used by astro.config.mjs.
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { imageMetadata } from 'astro/assets/utils';

/** Shows an image at its own width, up to the 720px article column. */
async function imageData(url, wanted = Infinity) {
  if (url.startsWith('/')) return {};
  const file = decodeURI(url).replace('../../', 'src/');
  const { width } = await imageMetadata(await readFile(file), file);
  const shown = Math.min(720, width, wanted || Infinity);
  return { hProperties: { sizes: `(min-width: ${shown + 40}px) ${shown}px, calc(100vw - 40px)` } };
}

/** Leaves out images that would break the build or show as a broken icon. */
function usable(url) {
  if (url.startsWith('/')) return existsSync(`public${decodeURI(url)}`);
  if (url.startsWith('../../assets/blog/')) return existsSync(decodeURI(url).replace('../../', 'src/'));
  return false;
}
const checked = (url) => {
  if (usable(url)) return true;
  // The site's security policy only allows its own images, so images hosted elsewhere never load.
  console.warn(`[blog] Image left out because it isn't in the Blog images library: ${url}`);
  return false;
};

export const articleMarkdown = {
  name: 'article-markdown',
  // The article title is the only H1.
  heading(node, ctx) {
    if (node.depth === 1) ctx.setField(node, 'depth', 2);
  },
  async image(node, ctx) {
    if (!checked(node.url)) return ctx.removeNode(node);
    ctx.setField(node, 'data', await imageData(node.url));
  },
  // The editor writes an <img> tag for some images. Turn it back into Markdown so it gets optimized.
  async html(node, ctx) {
    const tag = node.value.trim();
    if (!/^<img\b[^>]*>$/i.test(tag)) return;
    const read = (name) => tag.match(new RegExp(`\\s${name}=(["'])(.*?)\\1`, 'i'))?.[2] ?? '';
    const url = read('src');
    if (!checked(url)) return ctx.removeNode(node);
    const image = { type: 'image', url, alt: read('alt'), title: null, data: await imageData(url, parseInt(read('width'), 10)) };
    ctx.replaceNode(node, ctx.parent(node)?.type === 'root' ? { type: 'paragraph', children: [image] } : image);
  },
};

/** Lets a wide table scroll on its own, with the keyboard too. */
export const scrollTables = {
  name: 'scroll-tables',
  element: {
    filter: ['table'],
    visit(node, ctx) {
      ctx.wrapNode(node, {
        type: 'element',
        tagName: 'div',
        properties: { className: ['table'], role: 'region', tabIndex: 0, ariaLabel: 'Table' },
        children: [],
      });
    },
  },
};

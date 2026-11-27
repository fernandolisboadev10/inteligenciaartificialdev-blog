// @ts-check
import { copyFileSync, readFileSync, readdirSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import rehypeExternalLinks from 'rehype-external-links';

const blogDir = new URL('./src/content/blog/', import.meta.url);
const dateBySlug = new Map();
const translationBySlug = new Map();

for (const file of readdirSync(blogDir)) {
  if (!file.endsWith('.md')) continue;
  const content = readFileSync(new URL(file, blogDir), 'utf-8');
  const match = content.match(/^updated:\s*(\S+)/m) ?? content.match(/^date:\s*(\S+)/m);
  if (match) {
    dateBySlug.set(file.replace(/\.md$/, ''), new Date(match[1]));
  }
  const translation = content.match(/^translation:\s*["']?([^"'\s]+)/m);
  if (translation) {
    translationBySlug.set(file.replace(/\.md$/, ''), translation[1]);
  }
}

// Keep editorial links to published article paths aligned with their canonical URLs.
function canonicalArticleLinks() {
  function normalize(node) {
    if (node.tagName === 'a') {
      const href = node.properties.href;
      if (typeof href === 'string' && /^\/[a-z0-9-]+$/.test(href) && dateBySlug.has(href.slice(1))) {
        node.properties.href = href + '/';
      }
    }
    node.children?.forEach(normalize);
  }
  return normalize;
}

// https://astro.build/config
export default defineConfig({
  site: 'https://inteligenciaartificialdev.com',
  trailingSlash: 'always',
  redirects: {
    // Blog migrado a español (2026-10-12): slugs en inglés -> equivalente en español
    "/ai-900-ai-901-worth-it": { status: 301, destination: "/ai-900-ai-901-vale-la-pena/" },
    "/chatgpt-study-commands": { status: 301, destination: "/chatgpt-comandos-para-estudiar/" },
    "/chatgpt-detector-false-positives": { status: 301, destination: "/chatgpt-detector-falsos-positivos/" },
    "/chatgpt-sol-terra-luna-models": { status: 301, destination: "/chatgpt-modelos-sol-terra-luna/" },
    "/claude-code-hidden-features": { status: 301, destination: "/claude-code-funciones-ocultas/" },
    "/deepseek-vs-chatgpt-pomodoro-timer": { status: 301, destination: "/deepseek-vs-chatgpt-temporizador-pomodoro/" },
    "/ai-coding-tools-case-studies": { status: 301, destination: "/estudios-de-caso-herramientas-ia-codigo/" },
    "/grok-api-pricing": { status: 301, destination: "/grok-api-precio/" },
    "/vibe-coding-habits": { status: 301, destination: "/vibe-coding-6-habitos-sin-desorden/" },
    "/ai-slop-pull-requests-open-source": { status: 301, destination: "/slop-de-ia-pull-requests-open-source/" },
    // slug sin el año (2026-10-24)
    "/herramientas-vibe-coding-crear-apps-ia-2026": { status: 301, destination: "/herramientas-vibe-coding-crear-apps-ia/" },
    // consolidado en techonplay.com (canibalizacao)
    "/gemini-student": { status: 301, destination: "https://techonplay.com/google-ai-plus-for-students/" },
  },

  integrations: [
    sitemap({
      serialize(item) {
        const slug = new URL(item.url).pathname.replace(/^\/|\/$/g, '');
        const date = dateBySlug.get(slug);
        if (date) item.lastmod = date;
        const translation = translationBySlug.get(slug);
        if (translation) {
          item.links = [
            { url: item.url, lang: 'es' },
            { url: `https://inteligenciartificial.dev.br/${translation}/`, lang: 'pt-BR' },
            { url: item.url, lang: 'x-default' },
          ];
        }
        return item;
      },
    }),
    {
      name: 'sitemap-alias',
      hooks: {
        'astro:build:done': ({ dir }) => {
          copyFileSync(new URL('sitemap-index.xml', dir), new URL('sitemap.xml', dir));
        },
      },
    },
  ],
  markdown: {
    processor: unified({
      rehypePlugins: [
        canonicalArticleLinks,
        [rehypeExternalLinks, { target: '_blank', rel: ['noopener', 'noreferrer'] }],
      ],
    }),
  },
});

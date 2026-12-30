import { SITE } from '../config/site';

// Généré selon SITE.indexable : tout est bloqué tant que le site n'est pas lancé.
// Une fois lancé, la politique IA suit SITE.ai (recherche / entraînement, réglables séparément).
const AI_SEARCH = ['OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'Perplexity-User', 'Claude-SearchBot', 'Claude-User'];
const AI_TRAINING = ['GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended', 'CCBot', 'meta-externalagent'];

const group = (agents: string[], allow: boolean) =>
  agents.map((a) => `User-agent: ${a}`).join('\n') + `\n${allow ? 'Allow: /' : 'Disallow: /'}\n`;

export function GET() {
  const body = SITE.indexable
    ? [
        '# Moteurs de recherche',
        'User-agent: *\nAllow: /\n',
        '# Moteurs de réponse IA (citent et renvoient vers les articles)',
        group(AI_SEARCH, SITE.ai.search),
        '# Collecte pour l\'entraînement des modèles',
        group(AI_TRAINING, SITE.ai.training),
        `Sitemap: ${SITE.url}/sitemap-index.xml`,
        '',
      ].join('\n')
    : `User-agent: *\nDisallow: /\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}

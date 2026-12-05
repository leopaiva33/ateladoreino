// Peças comuns das publicações nas redes: o link do artigo com UTM (para o relatório saber de
// onde veio cada visita) e a linha que oferece o guia grátis do tema (isca), com a mesma regra
// do site (src/utils/escolher-isca.mjs).
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { escolherIsca } from '../../src/utils/escolher-isca.mjs';

/** Link do artigo com UTM. origem: youtube, facebook, threads...; campanha: short, post, reel... */
export function linkComUtm(site, caminho, origem, campanha) {
  return `${site}${caminho}?utm_source=${origem}&utm_medium=social&utm_campaign=${campanha}`;
}

/** Tags e campo `isca` do cabeçalho do artigo. */
export async function dadosDoArtigo(slug) {
  const texto = await readFile(join('src', 'content', 'blog', `${slug}.md`), 'utf8').catch(() => '');
  const fm = texto.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
  let tags = [];
  try {
    tags = JSON.parse(fm.match(/^tags:\s*(\[.*\])\s*$/m)?.[1] ?? '[]');
  } catch {}
  const isca = fm.match(/^isca:\s*"?([\w-]+)"?\s*$/m)?.[1];
  return { tags, isca };
}

/**
 * Linha "Grátis: <guia>: <link>" com o guia do tema do artigo, ou '' se não houver isca válida.
 * Vai no fim da descrição, antes da assinatura: primeiro o artigo, depois o guia.
 */
export async function linhaIsca(site, slug, origem) {
  const catalogo = JSON.parse(await readFile(join('src', 'data', 'iscas.json'), 'utf8'));
  const { tags, isca } = await dadosDoArtigo(slug);
  const e = escolherIsca(catalogo, tags, isca);
  return e ? `Grátis: ${e.oferta}\n${linkComUtm(site, `/guias/${e.isca}/`, origem, 'isca')}` : '';
}

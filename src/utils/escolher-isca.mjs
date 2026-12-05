// Regra única de escolha da isca (guia grátis em PDF), usada pelo site (src/utils/iscas.ts) e
// pelos scripts de publicação nas redes (scripts/lib/divulgacao.mjs). JavaScript puro, sem
// importar nada, para funcionar nos dois lados.
//
// Ordem: a isca fixa do artigo (campo `isca`), a primeira do catálogo com tag em comum, a do
// catálogo marcada com `padrao: true`. Iscas com `ate` no passado são ignoradas. null = nenhuma.

/**
 * @param {Record<string, any>} catalogo conteúdo de src/data/iscas.json
 * @param {string[]} tags tags do artigo
 * @param {string} [fixa] campo `isca` do artigo
 * @param {number} [agora] data de referência (ms), padrão Date.now()
 * @returns {{ isca: string, titulo: string, texto: string, botao: string, oferta: string } | null}
 */
export function escolherIsca(catalogo, tags = [], fixa, agora = Date.now()) {
  const valida = (e) => e && (!e.ate || agora < Date.parse(e.ate));
  const entradas = Object.entries(catalogo).filter(([nome, e]) => !nome.startsWith('_') && valida(e));
  const norm = (t) => String(t).toLocaleLowerCase('pt-BR');
  const minhas = new Set(tags.map(norm));
  const achada =
    (fixa && entradas.find(([nome]) => nome === fixa)) ||
    entradas.find(([, e]) => (e.tags ?? []).some((t) => minhas.has(norm(t)))) ||
    entradas.find(([, e]) => e.padrao);
  if (!achada) return null;
  const [isca, e] = achada;
  return { isca, titulo: e.titulo, texto: e.texto, botao: e.botao, oferta: e.oferta ?? e.titulo.replace(/^Grátis:\s*/i, '') };
}

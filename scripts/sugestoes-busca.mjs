// Coleta as sugestões do autocompletar do Google (Brasil, português) para um ou mais termos:
// o próprio termo, o termo seguido de cada letra (a-z) e as perguntas mais comuns
// ("como", "o que", "por que", "qual"...). É o que as pessoas de fato digitam, e a matéria-prima
// da skill `pauta-seo`. Não traz volume de busca; a ordem do Google já indica o que é mais buscado.
//
// Saída: pesquisas/sugestoes/<termo>.json (uma lista sem repetição, na ordem em que apareceram).
// Uso: node scripts/sugestoes-busca.mjs "como orar" "salmo 91"
//      (ou TERMOS="como orar, salmo 91" node scripts/sugestoes-busca.mjs)
// Roda no workflow "Sugestões de busca" (o Google não é acessível de todo ambiente).
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const termos = [...process.argv.slice(2), ...(process.env.TERMOS ?? '').split(',')].map((t) => t.trim().toLowerCase()).filter(Boolean);
if (!termos.length) {
  console.error('Uso: node scripts/sugestoes-busca.mjs "termo 1" "termo 2"');
  process.exit(1);
}
const PERGUNTAS = ['como', 'o que', 'o que é', 'por que', 'qual', 'quando', 'quem', 'onde'];
const LETRAS = 'abcdefghijlmnopqrstuvxz'.split('');
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
const slug = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

async function sugerir(q) {
  const url = `https://suggestqueries.google.com/complete/search?client=firefox&hl=pt-BR&gl=br&q=${encodeURIComponent(q)}`;
  for (let tentativa = 1; tentativa <= 3; tentativa++) {
    const r = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 (pesquisa de pauta)' } });
    if (r.ok) {
      const texto = new TextDecoder('utf-8').decode(await r.arrayBuffer());
      return JSON.parse(texto)[1] ?? [];
    }
    await espera(2000 * tentativa);
  }
  console.log(`::warning::Sem resposta para "${q}".`);
  return [];
}

await mkdir(join('pesquisas', 'sugestoes'), { recursive: true });
for (const termo of termos) {
  const consultas = [termo, ...PERGUNTAS.map((p) => `${p} ${termo}`), ...LETRAS.map((l) => `${termo} ${l}`)];
  const vistas = new Map();
  for (const q of consultas) {
    for (const s of await sugerir(q)) if (!vistas.has(s)) vistas.set(s, q);
    await espera(400); // educado com o Google: poucas consultas por segundo
  }
  const sugestoes = [...vistas.keys()];
  const arq = join('pesquisas', 'sugestoes', `${slug(termo)}.json`);
  await writeFile(arq, JSON.stringify({ termo, coletadoEm: new Date().toISOString(), total: sugestoes.length, sugestoes }, null, 2) + '\n');
  console.log(`${termo}: ${sugestoes.length} sugestões em ${arq}`);
}

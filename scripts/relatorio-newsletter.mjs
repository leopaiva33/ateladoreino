// Relatório da newsletter (Brevo): tamanho da lista, inscrições novas da semana e o desempenho da
// última edição enviada. Só números agregados (nenhum e-mail aparece no relatório).
//
// Credenciais: BREVO_API_KEY (segredo) e BREVO_LIST_ID (variável), as mesmas do workflow da newsletter.
// A última edição vem de conteudo-social/newsletter/<data>.json (campo "campanha").
//
// Uso: node scripts/relatorio-newsletter.mjs [dias]   (padrão: 7)
import { appendFile, readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const { BREVO_API_KEY, BREVO_LIST_ID } = process.env;
if (!BREVO_API_KEY || !BREVO_LIST_ID) {
  console.error('Faltam credenciais: BREVO_API_KEY e BREVO_LIST_ID.');
  process.exit(1);
}
const lista = Number(String(BREVO_LIST_ID).replace(/[^0-9]/g, ''));
const dias = Number(process.argv[2] ?? 7);
const desde = new Date(Date.now() - dias * 864e5);

async function brevo(caminho) {
  const r = await fetch(`https://api.brevo.com/v3/${caminho}`, { headers: { 'api-key': BREVO_API_KEY, accept: 'application/json' } });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`Brevo respondeu ${r.status} em ${caminho.split('?')[0]}: ${JSON.stringify(j).slice(0, 300)}`);
  return j;
}

const fmt = (n) => Number(n ?? 0).toLocaleString('pt-BR');
const pct = (a, b) => (Number(b) ? `${((Number(a) / Number(b)) * 100).toFixed(1)}%` : '–');
const tabela = (cab, linhas) => [`| ${cab.join(' | ')} |`, `|${cab.map(() => '---').join('|')}|`, ...linhas.map((l) => `| ${l.join(' | ')} |`)].join('\n');

// 1. A lista: inscritos ativos (confirmados) e descadastrados.
const info = await brevo(`contacts/lists/${lista}`);
const inscritos = Number(info.uniqueSubscribers ?? info.totalSubscribers ?? 0);
const bloqueados = Number(info.totalBlacklisted ?? 0);

// 2. Contatos criados no período (só entram na lista depois de confirmar o e-mail).
let novos = 0;
let novosDescadastrados = 0;
for (let offset = 0; ; offset += 1000) {
  const pagina = await brevo(`contacts?limit=1000&offset=${offset}&createdSince=${encodeURIComponent(desde.toISOString())}`);
  const contatos = pagina.contacts ?? [];
  for (const c of contatos) {
    if (!(c.listIds ?? []).includes(lista)) continue;
    if (c.emailBlacklisted) novosDescadastrados++;
    else novos++;
  }
  if (contatos.length < 1000) break;
}

// 3. A última edição enviada (registro gravado por scripts/newsletter.mjs).
const pasta = join('conteudo-social', 'newsletter');
const registros = (await readdir(pasta).catch(() => [])).filter((f) => /^\d{4}-\d{2}-\d{2}\.json$/.test(f)).sort();
let edicao = null;
if (registros.length) {
  const reg = JSON.parse(await readFile(join(pasta, registros.at(-1)), 'utf8'));
  if (reg.campanha) {
    const camp = await brevo(`emailCampaigns/${reg.campanha}?statistics=globalStats`);
    const g = camp.statistics?.globalStats ?? {};
    edicao = {
      data: registros.at(-1).replace('.json', ''),
      assunto: reg.assunto ?? camp.subject ?? '',
      entregues: Number(g.delivered ?? 0),
      aberturas: Number(g.uniqueViews ?? 0),
      cliques: Number(g.uniqueClicks ?? 0),
      descadastros: Number(g.unsubscriptions ?? 0),
    };
  }
}

const saida = [
  `# Newsletter (Brevo): últimos ${dias} dias`,
  '',
  tabela(
    ['Inscritos na lista', `Inscrições novas (${dias} dias)`, `Descadastrados entre os novos`, 'Descadastrados (total)'],
    [[fmt(inscritos), fmt(novos), fmt(novosDescadastrados), fmt(bloqueados)]],
  ),
  '',
  '_Inscrição nova = contato que confirmou o e-mail no período (dupla confirmação)._',
];
if (edicao) {
  saida.push(
    '',
    `## Última edição: ${edicao.data.split('-').reverse().join('/')}`,
    '',
    `Assunto: ${edicao.assunto}`,
    '',
    tabela(
      ['Entregues', 'Aberturas', 'Taxa de abertura', 'Cliques', 'Taxa de cliques', 'Descadastros'],
      [[fmt(edicao.entregues), fmt(edicao.aberturas), pct(edicao.aberturas, edicao.entregues), fmt(edicao.cliques), pct(edicao.cliques, edicao.entregues), fmt(edicao.descadastros)]],
    ),
    '',
    '_A taxa de abertura é aproximada: alguns programas de e-mail abrem as mensagens sozinhos e outros bloqueiam a contagem._',
  );
}

// Números-chave para o relatório semanal (scripts/relatorio-semanal.mjs).
if (process.env.RESUMO_JSON) {
  await writeFile(
    process.env.RESUMO_JSON,
    JSON.stringify({
      dias,
      inscritos,
      novos,
      descadastrados: bloqueados,
      edicao: edicao
        ? { ...edicao, taxaAbertura: edicao.entregues ? edicao.aberturas / edicao.entregues : null, taxaCliques: edicao.entregues ? edicao.cliques / edicao.entregues : null }
        : null,
    }),
  );
}

const texto = saida.join('\n');
console.log(texto);
if (process.env.GITHUB_STEP_SUMMARY) await appendFile(process.env.GITHUB_STEP_SUMMARY, texto + '\n');

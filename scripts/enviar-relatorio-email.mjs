// Envia por e-mail o relatório semanal mais recente (relatorios/semanal/AAAA-MM-DD.md), pelo Brevo
// (e-mail transacional). Usado por .github/workflows/relatorio-semanal.yml depois de gerar o relatório.
//
// Variáveis: BREVO_API_KEY (segredo), BREVO_SENDER_EMAIL (e-mail ou ID do remetente no Brevo) e o
// destinatário em RELATORIO_EMAIL; sem ela, usa BREVO_TEST_EMAIL (o mesmo do teste da newsletter).
// Vários destinatários: separados por vírgula. Sem configuração, só avisa e não falha.
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const PASTA = 'relatorios/semanal';
const { BREVO_API_KEY, BREVO_SENDER_EMAIL } = process.env;
const destino = String(process.env.RELATORIO_EMAIL || process.env.BREVO_TEST_EMAIL || '')
  .split(',').map((e) => e.trim()).filter(Boolean);
if (!BREVO_API_KEY || !BREVO_SENDER_EMAIL || !destino.length) {
  console.log('E-mail do relatório não configurado (BREVO_API_KEY, BREVO_SENDER_EMAIL e RELATORIO_EMAIL ou BREVO_TEST_EMAIL). Nada enviado.');
  process.exit(0);
}

// Remetente como na newsletter: o e-mail verificado no Brevo ou o número (ID) do remetente.
const remetenteBruto = BREVO_SENDER_EMAIL.trim();
const remetente = remetenteBruto.includes('@')
  ? { name: 'A Tela do Reino', email: remetenteBruto }
  : { name: 'A Tela do Reino', id: Number(remetenteBruto.replace(/[^0-9]/g, '')) };

const arquivos = (await readdir(PASTA)).filter((f) => /^\d{4}-\d{2}-\d{2}\.md$/.test(f)).sort();
if (!arquivos.length) throw new Error(`Nenhum relatório em ${PASTA}.`);
const nome = arquivos.at(-1);
const md = await readFile(join(PASTA, nome), 'utf8');
const [a, m, d] = nome.slice(0, 10).split('-');

// Markdown simples (títulos, listas, tabelas, negrito, código, links) para HTML de e-mail.
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const inline = (t) => esc(t)
  .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/(https?:\/\/[^\s<)]+)/g, '<a href="$1">$1</a>');
const linhas = md.split('\n');
const out = [];
const celulas = (l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
for (let i = 0; i < linhas.length; ) {
  const l = linhas[i];
  if (l.startsWith('<details>')) {
    const t = l.match(/<strong>(.*?)<\/strong>/);
    out.push(`<h2 style="color:#5a1e2c;border-bottom:2px solid #eee;padding-bottom:4px;margin-top:28px">${t ? t[1] : ''}</h2>`);
    i++; continue;
  }
  if (l.startsWith('</details>')) { i++; continue; }
  if (l.startsWith('|')) {
    const rows = [];
    while (i < linhas.length && linhas[i].startsWith('|')) rows.push(linhas[i++]);
    const th = celulas(rows[0]).map((c) => `<th style="border:1px solid #ddd;padding:4px 8px;background:#f6f1ea;text-align:left">${inline(c)}</th>`).join('');
    const trs = rows.slice(2).map((r) => '<tr>' + celulas(r).map((c) => `<td style="border:1px solid #ddd;padding:4px 8px;vertical-align:top">${inline(c)}</td>`).join('') + '</tr>').join('');
    out.push(`<table style="border-collapse:collapse;font-size:13px;margin:8px 0"><tr>${th}</tr>${trs}</table>`);
    continue;
  }
  const h = l.match(/^(#{1,4}) (.*)/);
  if (h) { out.push(`<h${h[1].length} style="color:#5a1e2c">${inline(h[2])}</h${h[1].length}>`); i++; continue; }
  if (/^\s*- /.test(l)) {
    const itens = [];
    while (i < linhas.length && /^\s*- /.test(linhas[i])) itens.push(linhas[i++].trim().slice(2));
    out.push('<ul>' + itens.map((x) => `<li>${inline(x)}</li>`).join('') + '</ul>');
    continue;
  }
  if (l.trim()) out.push(`<p>${inline(l.trim().replace(/^_|_$/g, ''))}</p>`);
  i++;
}
const html = `<div style="font-family:Arial,sans-serif;font-size:14px;line-height:1.5;color:#222;max-width:900px">${out.join('\n')}</div>`;

const r = await fetch('https://api.brevo.com/v3/smtp/email', {
  method: 'POST',
  headers: { 'api-key': BREVO_API_KEY, 'content-type': 'application/json', accept: 'application/json' },
  body: JSON.stringify({
    sender: remetente,
    to: destino.map((email) => ({ email })),
    subject: `Relatório semanal da A Tela do Reino: ${d}/${m}/${a}`,
    htmlContent: html,
    textContent: md,
  }),
});
const corpo = await r.text();
if (!r.ok) throw new Error(`Brevo respondeu ${r.status}: ${corpo.slice(0, 300)}`);
console.log(`Relatório ${nome} enviado por e-mail para ${destino.length} destinatário(s).`);

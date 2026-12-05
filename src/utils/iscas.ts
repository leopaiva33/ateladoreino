import catalogo from '../data/iscas.json';
import { SITE } from '../config';

export interface Isca {
  isca: string;
  titulo: string;
  texto: string;
  botao: string;
}
interface Entrada {
  titulo: string;
  texto: string;
  botao: string;
  ate?: string;
  tags?: string[];
}

const valida = (ate?: string) => !ate || Date.now() < Date.parse(ate);
const entradas = Object.entries(catalogo).filter(([nome]) => !nome.startsWith('_')) as [string, Entrada][];
const norm = (t: string) => t.toLocaleLowerCase('pt-BR');

/**
 * Escolhe a isca (guia em PDF) do fim do artigo: a do campo `isca` do artigo, senão a primeira do
 * catálogo (src/data/iscas.json) com tag em comum, senão a SITE.iscaDestaque. Iscas vencidas
 * (`ate` no passado) são ignoradas. `null` = caixa genérica da newsletter.
 */
export function escolherIsca(tags: string[], fixa?: string): Isca | null {
  const comoIsca = ([isca, e]: [string, Entrada]): Isca => ({ isca, titulo: e.titulo, texto: e.texto, botao: e.botao });
  if (fixa) {
    const e = entradas.find(([nome]) => nome === fixa);
    if (e && valida(e[1].ate)) return comoIsca(e);
  }
  const minhas = new Set(tags.map(norm));
  const porTag = entradas.find(([, e]) => valida(e.ate) && (e.tags ?? []).some((t) => minhas.has(norm(t))));
  if (porTag) return comoIsca(porTag);
  const d = SITE.iscaDestaque;
  if (d && valida(d.ate)) return { isca: d.isca, titulo: d.titulo, texto: d.texto, botao: d.botao };
  return null;
}

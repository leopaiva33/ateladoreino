import catalogo from '../data/iscas.json';
import { escolherIsca as escolher } from './escolher-isca.mjs';

export interface Isca {
  isca: string;
  titulo: string;
  texto: string;
  botao: string;
  oferta: string;
}

/**
 * Isca (guia em PDF) do fim do artigo: a do campo `isca`, senão a primeira do catálogo
 * (src/data/iscas.json) com tag em comum, senão a marcada com `padrao`. `null` = caixa genérica
 * da newsletter. A regra fica em escolher-isca.mjs, a mesma usada nas redes sociais.
 */
export function escolherIsca(tags: string[], fixa?: string): Isca | null {
  return escolher(catalogo, tags, fixa);
}

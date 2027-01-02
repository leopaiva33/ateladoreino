/**
 * Temas do blog. Cada artigo usa um destes nomes em `category` (o build falha com outro nome) e
 * cada tema com artigo publicado ganha uma página em /blog/tema/<slug>/.
 * Para criar um tema, acrescente uma linha aqui. A ordem é a que aparece no site.
 */
export const CATEGORIAS = [
  {
    nome: 'Torá',
    slug: 'tora',
    descricao:
      'A parashá da semana em 5 minutos e textos sobre a Torá: o que acontece em cada porção, o contexto judaico e a ligação com Jesus.',
  },
  {
    nome: 'Jesus e os Evangelhos',
    slug: 'jesus-e-os-evangelhos',
    descricao:
      'Quem foi Jesus, as pessoas ao redor dele e o mundo em que viveu: parábolas, apóstolos, fariseus e palavras hebraicas dos Evangelhos.',
  },
  {
    nome: 'Festas e datas',
    slug: 'festas-e-datas',
    descricao:
      'As festas bíblicas e as datas do calendário cristão: origem, significado e o que cada uma mostra sobre Jesus.',
  },
  {
    nome: 'Oração',
    slug: 'oracao',
    descricao:
      'Como orar, orações para momentos do dia e da vida e o que a Bíblia ensina sobre falar com Deus.',
  },
  {
    nome: 'Salmos e versículos',
    slug: 'salmos-e-versiculos',
    descricao:
      'Salmos e versículos conhecidos explicados no contexto, com sugestões de como ler e orar cada texto.',
  },
  {
    nome: 'Vida cristã',
    slug: 'vida-crista',
    descricao:
      'Fé no dia a dia: leitura da Bíblia, devocional, família, perdão e confiança em Deus nos tempos difíceis.',
  },
  {
    nome: 'Avivamentos',
    slug: 'avivamentos',
    descricao:
      'O que é avivamento segundo a Bíblia e a história dos morávios, de John Wesley e da Rua Azusa.',
  },
] as const;

export const NOMES_CATEGORIAS = CATEGORIAS.map((c) => c.nome);

/** Endereço da página do tema. */
export const linkCategoria = (nome: string) => {
  const c = CATEGORIAS.find((c) => c.nome === nome);
  return c ? `/blog/tema/${c.slug}/` : '/blog/';
};

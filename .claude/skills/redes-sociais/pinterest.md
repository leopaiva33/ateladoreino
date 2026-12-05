# Pinterest

**Papel:** funciona como um buscador de imagens. Cada pin é um link clicável para o artigo
e continua trazendo visitas por meses. Conteúdo devocional (versículos, orações, planos de
leitura) tem procura constante. **É a rede com melhor relação entre esforço e visitas ao
site**, porque já está toda automática.

## O que sai automático
Dois pins por artigo (`npm run pin`): o pin 1 (ilustração + título) e o pin 2 (versículo),
três dias depois, com link com UTM (`utm_source=pinterest`). Workflow `pinterest.yml`,
inclusive para artigos antigos.

## Checklist
- **Pastas por tema**, com nome que as pessoas buscam ("Oração", "Versículos de força",
  "Salmos", "Estudo bíblico para iniciantes", "Festas bíblicas"), em vez de uma pasta só. Se
  o usuário criar as pastas, proponha ajustar `scripts/publicar-pinterest.mjs` para escolher
  a pasta pela categoria ou tag do artigo (hoje usa `PINTEREST_BOARD`).
- **Títulos e descrições dos pins** começam pela expressão de busca ("Oração da manhã: ...").
  Isso vem do título do artigo e da legenda do carrossel; ajuste lá.
- **Pin do guia grátis:** para cada isca, um pin com a capa do guia e link para
  `/guias/<isca>/`. Hoje isso é à mão: entregue o texto (título até 100 caracteres,
  descrição até 500, com as palavras de busca) e diga qual imagem usar.
- Conta comercial com o site verificado (o usuário confirma em Configurações): melhora a
  distribuição e libera as estatísticas.

## O que medir
Visitas ao site com origem Pinterest no relatório semanal (Google Analytics, origem
`pinterest`).

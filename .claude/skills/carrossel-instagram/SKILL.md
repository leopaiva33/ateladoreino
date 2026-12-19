---
name: carrossel-instagram
description: Cria um carrossel do Instagram (e o Reel e os pins do Pinterest feitos dos mesmos slides) a partir de um artigo aprovado da A Tela do Reino, no modelo com fotos, gancho na capa e iscas que prendem a atenção até o último slide.
---

Leia `.claude/guia-da-marca.md` e o artigo indicado (em `src/content/blog`).
Siga o guia: tom acolhedor e simples, tradução ARC com referência em toda
citação, aviso em temas sensíveis, nenhuma promessa de cura ou prosperidade e
nenhum relato pessoal ou testemunho inventado.

Entregue em `conteudo-social/<slug-do-artigo>/`:
- `carrossel.md`: o roteiro legível (slides numerados e legenda).
- `carrossel.json`: o mesmo conteúdo no formato que o gerador lê (abaixo).

Modelo completo e aprovado: `.claude/skills/carrossel-instagram/exemplo-carrossel.json`
(oração de gratidão). Abra-o antes de escrever.

## Série, pilar e o que ensinar
- Antes de escrever, defina a **série** e o **pilar** do carrossel (tabela "Linha
  editorial" em `.claude/skills/redes-sociais/instagram.md`) e anote os dois no topo do
  `carrossel.md`. Quando a série for o benefício, ela pode ser o `chapeu` da capa
  ("O Mundo de Jesus", "Você Sabia?").
- Cada carrossel ensina pelo menos **um contexto** do artigo (costume, palavra original,
  lugar, época) que o leitor não sabia. Se o artigo é devocional, procure esse contexto
  nele; se não houver, um slide com o contexto da passagem principal resolve.
- Escreva para dois leitores: o iniciante entende cada slide sem saber teologia; quem já
  estuda encontra a referência e o detalhe. Termo hebraico ou grego vem sempre explicado
  em poucas palavras.
- Tradição judaica (Talmude, Mishná) aparece como tradição, com a época, nunca como texto
  bíblico (veja "Regras bíblicas" no guia).

## Como prender a atenção (sem ferir o guia)
- **Capa = gancho.** Um título curto que dá vontade de deslizar, com uma palavra
  em destaque (`*simples*`); um selo (`chapeu`) com o formato ou o benefício
  ("1 minuto com Deus", "Guia rápido", "5 versículos"); e uma linha de apoio que
  diz o que a pessoa ganha. Curiosidade e benefício concreto, sim.
  **Proibido:** culpa ou medo como gancho ("Você está orando errado"),
  promessa de resultado ("Deus vai responder"), dado inventado ("quase ninguém
  faz") e superlativo que não dá para sustentar.
- **Uma isca por slide** (`isca`, até 5 palavras): antecipa o próximo slide e dá
  motivo para continuar ("Uma história de 10 pessoas", "Uma oração pronta",
  "E nos dias difíceis?"). A isca promete só o que o próximo slide entrega.
- **Um ponto por slide**, no máximo 25 palavras (sem contar a referência).
- **Versículo + destaque:** depois de cada versículo, uma frase curta de efeito
  (`destaque`) com o trecho mais forte em `*destaque*`
  ("Dez foram curados. *Só um voltou* para agradecer."). O versículo em si vai
  **exatamente** como na ARC, sem asteriscos e sem cortes que mudem o sentido.
- **Ritmo:** alterne foto (texto, versículo, oração) e fundo vinho (listas).
  Uma lista de 3 a 4 itens curtos a cada 4 ou 5 slides.
- **Slide de ação no meio** quando couber: uma oração pronta (`oracao`).
- **Final = um pedido de ação só.** Escolha conforme o tema (veja a skill
  `redes-sociais`, arquivo `instagram.md`):
  - **Guia grátis**, quando o artigo tem isca de tema em `src/data/iscas.json`
    (tag em comum ou campo `isca`; a isca `padrao` sozinha não conta): "Baixe
    grátis o *<oferta>*" + `rodape` "Guia grátis: link na bio". É o pedido
    que gera inscrito; use sempre que houver isca do tema.
  - **Salvar e enviar** nos demais ("Salve e ore de novo *amanhã.*", "Envie
    para alguém por quem você é grato hoje."), com o `rodape` "Texto
    completo: ateladoreino.com · link na bio".

## `carrossel.json`
```json
{
  "slug": "<slug>",
  "arte": "public/images/posts/<slug>.png",
  "legenda": "...",
  "slides": [
    { "tipo": "capa", "foto": "<url da candidata>", "chapeu": "...", "titulo": "Texto com *destaque*", "apoio": "...", "isca": "Deslize" },
    { "tipo": "texto", "foto": "<url da candidata>", "titulo": "...", "texto": "...", "isca": "..." },
    { "tipo": "versiculo", "foto": "<url da candidata>", "citacao": "texto ARC", "ref": "Livro 1:2", "destaque": "...", "isca": "..." },
    { "tipo": "lista", "titulo": "...", "itens": ["...", "..."], "isca": "..." },
    { "tipo": "oracao", "foto": "<url da candidata>", "titulo": "Ore agora, com estas palavras", "texto": "... Amém.", "isca": "..." },
    { "tipo": "final", "foto": "<url da candidata>", "titulo": "...", "texto": "...", "rodape": "Texto completo: ateladoreino.com · link na bio" }
  ]
}
```
- 7 a 10 slides: o primeiro é `capa`, o último é `final`.
- `texto` sem `titulo` vira uma frase grande; com `titulo`, título e texto menor.
- `foto` é opcional. Sem foto: capa e final usam a ilustração do artigo (`arte`)
  e os outros slides, fundo vinho. `lista` sempre usa fundo vinho.
- A letra se ajusta sozinha quando o texto é longo, mas texto curto chama mais.
- Música do Reel (opcional, no nível de cima do JSON): `"clima": "calma"` ou
  `"esperanca"` quando o tema não deixar claro, ou `"musica": "<arquivo>.mp3"` para
  fixar uma faixa. Sem isso, o gerador escolhe e alterna sozinho (veja
  `assets/musica/LEIA-ME.md`).

## Fotos
- Use fotos do **Pixabay** (padrão atual) ou do Pexels: uso comercial liberado, sem
  crédito obrigatório. Em `"foto"`, use a URL da candidata (`.../photo/..._1280.jpg`)
  ou `pexels:<id>`. O gerador baixa e guarda em `.cache-carrossel/` (fora do git).
- Para escolher: preencha `"busca"` (termos em inglês) em cada slide e envie o
  `carrossel.json`; o workflow *Buscar fotos dos carrosséis* grava até 8 candidatas em
  `fotos-carrossel.json`. Para trocar uma foto, mude a `busca` e envie de novo.
  Não repita foto já usada em outro carrossel e evite texto legível, pessoas em
  roupa íntima, símbolos de outras religiões e enfeites de Páscoa ou Natal.
- Combine a foto com o slide: amanhecer e paisagem com luz quente para capa e
  final; Bíblia aberta ou luz suave para versículos; algo do tema na oração
  (pão para gratidão pelo alimento, por exemplo); neblina ou noite para dor e
  espera.
- **Evite:** símbolos de uma denominação ou religião específica (terço, imagens
  de santos, Alcorão), texto legível em outra língua no primeiro plano, rostos
  em close, fotos claras demais atrás de texto longo e a mesma foto em dois
  slides.

## Gerar e conferir
1. Prévia (fora do git): `npm run carrossel -- <slug> --previa` e abra os
   arquivos em `video-previa/<slug>/`. Confira cada slide: texto legível sobre a
   foto, nada cortado, isca coerente com o slide seguinte.
2. Gere de verdade: `npm run carrossel -- <slug>` (slides `slide-NN.jpg`),
   `npm run reel -- <slug>` (Reel com os mesmos slides) e `npm run pin -- <slug>`
   (pins do Pinterest), em `public/social/<slug>/`.

A legenda é usada no carrossel e no Reel, então não escreva "deslize" nem
"carrossel" nela. Legenda: pergunta para engajamento, convite para compartilhar,
"Leia o texto completo em ateladoreino.com (link na bio)" e até 6 hashtags.
Quando o final oferece o guia, a legenda repete a oferta numa frase com a palavra
"grátis" ("O guia grátis com as 8 leituras está no link da bio."): no Facebook e
no Short, os scripts trocam "(link na bio)" pelo link do artigo e só acrescentam a
linha do guia quando a legenda ainda não fala em "grátis".
Na publicação (`scripts/legenda-instagram.mjs`), o gancho da capa vira a primeira
linha, a pergunta vai para o fim e o Reel recebe uma versão mais curta; não repita
o título da capa na legenda.

Em temas sensíveis, inclua um slide ou uma frase na legenda dizendo que o
conteúdo é devocional e não substitui ajuda profissional, médica ou pastoral.

Ao terminar, chame o agente `revisor` (Agent tool, `subagent_type: "revisor"`),
passando o caminho do `carrossel.json`, o do artigo de origem e a pasta dos
slides gerados. Se vier REPROVADO, corrija e chame de novo; só considere pronto
após o APROVADO. Não faça commit nem push sem o usuário pedir.

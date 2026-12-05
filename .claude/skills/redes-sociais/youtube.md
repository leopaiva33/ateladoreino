# YouTube (@atela_do_reino)

**Papel:** os **vídeos longos** são encontrados pela busca do YouTube e do Google por anos,
e a descrição leva ao site. Os **Shorts** trazem descoberta e inscritos, mas os links na
descrição de um Short **não são clicáveis no celular**: o caminho do Short para o site passa
pelo vídeo longo ("Vídeo relacionado").

Hoje o canal tem muitas visualizações e quase nenhuma visita ao site. A virada está nos
itens marcados com ★.

## O que sai automático
- **Shorts:** o Reel do artigo, com o link do artigo com UTM e o guia grátis do tema na
  descrição (`scripts/publicar-shorts.mjs`).
- **Vídeos longos:** `npm run video` monta a descrição com as **duas primeiras linhas** fixas:
  o link do artigo (`utm_campaign=video`) e o guia grátis do tema. Só essas linhas aparecem
  sem tocar em "mais" (`scripts/gerar-video.mjs`). O envio sai privado; o usuário publica
  no Studio.

## Checklist de cada vídeo longo (à mão, no YouTube Studio)
- ★ **Comentário fixado** logo depois de publicar: uma frase útil + o link do guia grátis
  do tema (ou do artigo). Entregue o texto pronto. Exemplo: "Para praticar durante a
  semana, o guia grátis com as orações está aqui: <link>".
- ★ **Tela final:** o vídeo citado no encerramento + o botão de inscrição.
- **Cards** (até 5): no momento em que o roteiro cita o artigo ou outro vídeo.
- **Playlist** certa (`conteudo-social/youtube-canal.json`).
- **Miniatura:** "Testar e comparar" com 3 versões.

## Checklist dos Shorts
- ★ **"Vídeo relacionado"** em cada Short, apontando para o vídeo longo do mesmo tema (é o
  único link clicável do Short). Sem vídeo longo do tema, aponte para o mais próximo.
  Entregue a lista: Short → vídeo longo.
- O título é o do artigo + `#Shorts`. Se o artigo tiver título fraco para a busca do
  YouTube, ajuste o título do Short no Studio começando pela expressão que as pessoas
  digitam (veja `pesquisas/sugestoes/`).

## Canal
- **Aba Comunidade** (liberada depois de certo número de inscritos; confira no Studio):
  1 post por semana com enquete ou o guia grátis.
- **Trailer do canal** para quem não é inscrito: o vídeo longo com mais retenção.
- **Links do canal** (Personalizar canal → Informações básicas): `https://ateladoreino.com/links/`
  primeiro.
- Descrição e palavras-chave do canal ficam em `conteudo-social/youtube-canal.json`
  (aplicadas pelo workflow *Ajustar canal do YouTube*).

## O que medir
Relatório semanal: inscritos, visualizações e visitas ao site com origem YouTube. Se as
visitas não subirem depois dos comentários fixados e dos vídeos relacionados, teste outro
texto de chamada no roteiro (skill `roteiro-youtube`).

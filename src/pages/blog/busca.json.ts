/** Índice da busca (src/components/Busca.astro): título, descrição, tema, tags e endereço. */
import { getPublishedPosts } from '../../utils/posts';

export async function GET() {
  const posts = await getPublishedPosts();
  return new Response(
    JSON.stringify(
      posts.map(({ id, data }) => ({
        t: data.title,
        d: data.description,
        c: data.category,
        k: data.tags.join(' '),
        u: `/blog/${id}/`,
      })),
    ),
    { headers: { 'content-type': 'application/json; charset=utf-8' } },
  );
}

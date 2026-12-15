import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const notas = (await getCollection('notas', ({ data }) => !data.borrador)).sort(
    (a, b) => b.data.fecha.getTime() - a.data.fecha.getTime(),
  );
  return rss({
    title: 'Miguel Macías · Notas',
    description: 'Una nota por decisión técnica.',
    site: context.site,
    items: notas.map((n) => ({
      title: n.data.titulo,
      pubDate: n.data.fecha,
      description: n.data.resumen,
      link: `/notas/${n.id}/`,
    })),
  });
}

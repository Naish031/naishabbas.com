import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { llmsText } from '../data/llms';

export const GET: APIRoute = async ({ site }) => {
  const work = (await getCollection('work')).sort((a, b) => a.data.order - b.data.order).map((e) => ({ id: e.id, ...e.data }));
  return new Response(llmsText(site!.toString(), work), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

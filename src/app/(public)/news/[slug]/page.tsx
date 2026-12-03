import Link from 'next/link';
import { getSupabase } from '@/lib/supabase/server';

export const revalidate = 60;

interface Post { id: number; title: string; content: any; category: string; published_at: string; cover_image_url: string; meta_description: string }

export default async function ArticlePage({ params }: { params: { slug: string } }) {
  const sb = getSupabase();
  let post: Post | null = null;
  if (sb) {
    const { data } = await sb.from('posts').select('*').eq('slug', params.slug).eq('status', 'published').single();
    post = data as Post;
  }

  if (!post) return <div className="pt-32 pb-20 px-6 text-center"><p className="text-gray-500">Article not found.</p><Link href="/news" className="text-black text-xs mt-4 inline-block">&larr; Back to news</Link></div>;

  return (
    <div className="pt-28 pb-20 px-6">
      <article className="max-w-3xl mx-auto">
        <Link href="/news" className="text-xs text-gray-500 hover:text-black transition-colors">&larr; All News</Link>
        <div className="flex items-center gap-3 mt-6 mb-3">
          {post.category && <span className="text-[10px] uppercase tracking-wider text-gold/60">{post.category.replace('_', ' ')}</span>}
          <span className="text-[10px] text-gray-500/60">{post.published_at ? new Date(post.published_at).toLocaleDateString('en-ZA', { day: 'numeric', month: 'long', year: 'numeric' }) : ''}</span>
        </div>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-black tracking-tight mb-8">{post.title}</h1>
        {typeof post.content === 'string' ? (
          post.content.trim() ? (
            <div
              className="prose prose-lg max-w-none prose-headings:font-display prose-headings:text-black prose-p:text-black/80 prose-blockquote:border-l-[3px] prose-blockquote:border-gold prose-blockquote:text-gray-500 prose-blockquote:italic prose-img:rounded"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          ) : (
            <p className="text-sm text-gray-500">Article content will be available soon.</p>
          )
        ) : (
          <div className="prose prose-lg max-w-none">
            {Array.isArray(post.content) && post.content.map((block: any, i: number) => {
              if (block.type === 'paragraph') return <p key={i} className="text-sm text-black/80 leading-relaxed mb-4">{block.text}</p>;
              if (block.type === 'heading') return <h2 key={i} className="font-display text-xl font-bold text-black mt-8 mb-3">{block.text}</h2>;
              if (block.type === 'quote') return <blockquote key={i} className="border-l-[3px] border-gold pl-6 my-6 italic text-gray-500">{block.text}</blockquote>;
              return <p key={i} className="text-sm text-black/80 leading-relaxed mb-4">{typeof block === 'string' ? block : JSON.stringify(block)}</p>;
            })}
            {(!post.content || !Array.isArray(post.content) || post.content.length === 0) && <p className="text-sm text-gray-500">Article content will be available soon.</p>}
          </div>
        )}
      </article>
    </div>
  );
}

import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPostById } from '@/lib/data';

export default async function PostDetailPage({ params }: { params: { id: string } }) {
  const id = parseInt(params.id, 10);
  if (isNaN(id)) notFound();

  const post = getPostById(id);
  if (!post) notFound();

  return (
    <main className="flex min-h-screen flex-col items-center p-24 gap-8" style={{ backgroundColor: '#D3E6D8' }}>
      <div className="max-w-2xl w-full">
        <Link
          href="/frontend/pages/posts"
          className="inline-flex items-center gap-1 text-sm text-gray-600 hover:text-black mb-6 transition-colors"
        >
          &larr; Back to Posts
        </Link>
        <div className="bg-white text-black border border-gray-300 rounded-lg p-8">
          <h1 className="text-3xl font-bold mb-2">{post.title}</h1>
          <p className="text-sm text-gray-500 mb-6">Post #{post.id} &middot; User #{post.userId}</p>
          <p className="text-base leading-relaxed">{post.body}</p>
        </div>
      </div>
    </main>
  );
}

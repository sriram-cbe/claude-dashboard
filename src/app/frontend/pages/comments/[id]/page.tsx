import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCommentById } from '@/lib/data';

export default async function CommentDetailPage({ params }: { params: { id: string } }) {
  const id = parseInt(params.id, 10);
  if (isNaN(id)) notFound();

  const comment = getCommentById(id);
  if (!comment) notFound();

  return (
    <main className="flex min-h-screen flex-col items-center p-24 gap-8" style={{ backgroundColor: '#D7D3E6' }}>
      <div className="max-w-2xl w-full">
        <Link
          href="/frontend/pages/comments"
          className="inline-flex items-center gap-1 text-sm text-gray-600 hover:text-black mb-6 transition-colors"
        >
          &larr; Back to Comments
        </Link>
        <div className="bg-white text-black border border-gray-300 rounded-lg p-8">
          <h1 className="text-3xl font-bold mb-2">{comment.name}</h1>
          <p className="text-sm text-gray-500 mb-1">{comment.email}</p>
          <p className="text-sm text-gray-500 mb-6">Comment #{comment.id} &middot; Post #{comment.postId}</p>
          <p className="text-base leading-relaxed">{comment.body}</p>
        </div>
      </div>
    </main>
  );
}

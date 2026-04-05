import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getTodoById } from '@/lib/data';

export default async function TodoDetailPage({ params }: { params: { id: string } }) {
  const id = parseInt(params.id, 10);
  if (isNaN(id)) notFound();

  const todo = getTodoById(id);
  if (!todo) notFound();

  return (
    <main className="flex min-h-screen flex-col items-center p-24 gap-8" style={{ backgroundColor: '#E6DFD3' }}>
      <div className="max-w-2xl w-full">
        <Link
          href="/frontend/pages/todos"
          className="inline-flex items-center gap-1 text-sm text-gray-600 hover:text-black mb-6 transition-colors"
        >
          &larr; Back to Todos
        </Link>
        <div className="bg-white text-black border border-gray-300 rounded-lg p-8">
          <h1 className="text-3xl font-bold mb-2">{todo.title}</h1>
          <p className="text-sm text-gray-500 mb-6">Todo #{todo.id} &middot; User #{todo.userId}</p>
          <p className={`text-base font-medium ${todo.completed ? 'text-green-600' : 'text-gray-500'}`}>
            {todo.completed ? 'Completed' : 'Pending'}
          </p>
        </div>
      </div>
    </main>
  );
}

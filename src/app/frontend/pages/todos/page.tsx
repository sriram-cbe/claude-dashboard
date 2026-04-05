import Link from 'next/link';
import { Todo, ApiResponse } from '@/types';

export default async function TodosPage() {
  const res = await fetch('http://localhost:3000/api/todos', { cache: 'no-store' });
  const json: ApiResponse<Todo[]> = await res.json();
  const todos = json.data;

  return (
    <main className="flex min-h-screen flex-col items-center p-24 gap-8">
      <div className="max-w-5xl w-full">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm text-gray-600 hover:text-black mb-6 transition-colors"
        >
          &larr; Back
        </Link>
        <h1 className="text-4xl font-bold mb-8">Todos</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {todos.map((todo) => (
            <div
              key={todo.id}
              className="bg-white text-black border border-gray-300 rounded-lg p-6 transition-shadow duration-200 hover:shadow-lg hover:bg-[#E6DFD3]"
            >
              <h2 className="text-xl font-semibold mb-1">{todo.title}</h2>
              <p className="text-sm text-gray-500 mb-4">Todo #{todo.id}</p>
              <div className="mt-4 pt-4 border-t border-gray-200 text-sm">
                <p className="font-medium">User #{todo.userId}</p>
                <p className={`italic ${todo.completed ? 'text-green-600' : 'text-gray-500'}`}>
                  {todo.completed ? 'Completed' : 'Pending'}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

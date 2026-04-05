import Link from 'next/link';
import { getAllUsers } from '@/lib/data';

export default async function UsersPage() {
  const users = await getAllUsers();

  return (
    <main className="flex min-h-screen flex-col items-center p-24 gap-8">
      <div className="max-w-5xl w-full">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm text-gray-600 hover:text-black mb-6 transition-colors"
        >
          &larr; Back
        </Link>
        <h1 className="text-4xl font-bold mb-8">Users</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((user) => (
            <div
              key={user.id}
              className="bg-white text-black border border-gray-300 rounded-lg p-6 transition-shadow duration-200 hover:shadow-lg hover:bg-[#ECFFA1]"
            >
              <h2 className="text-xl font-semibold mb-1">{user.name}</h2>
              <p className="text-sm text-gray-500 mb-4">@{user.username}</p>
              <div className="space-y-1 text-sm">
                <p>{user.email}</p>
                <p>{user.phone}</p>
                <p>{user.website}</p>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200 text-sm">
                <p className="font-medium">{user.company.name}</p>
                <p className="text-gray-500 italic">{user.company.catchPhrase}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

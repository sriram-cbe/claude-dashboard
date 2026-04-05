export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center p-24 gap-8">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex">
        <h1 className="text-4xl font-bold">Claude Dashboard</h1>
      </div>

      <div className="grid text-center lg:max-w-5xl lg:w-full lg:grid-cols-4 lg:text-left gap-[10px]">
        <a
          href="/frontend/pages/users"
          className="group rounded-lg border border-gray-300 transition-colors hover:bg-[#ECFFA1] hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30"
          style={{ padding: '10px', boxShadow: '2px 2px 0px rgba(0,0,0,0.2)' }}
        >
          <h2 className="mb-3 text-2xl font-semibold">
            Users{' '}
            <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
              -&gt;
            </span>
          </h2>
          <p className="m-0 max-w-[30ch] text-sm opacity-50">
            Access all the user data endpoints
          </p>
        </a>

        <a
          href="/frontend/pages/posts"
          className="group rounded-lg border border-gray-300 transition-colors hover:bg-[#D3E6D8] hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30"
          style={{ padding: '10px', boxShadow: '2px 2px 0px rgba(0,0,0,0.2)' }}
        >
          <h2 className="mb-3 text-2xl font-semibold">
            Posts{' '}
            <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
              -&gt;
            </span>
          </h2>
          <p className="m-0 max-w-[30ch] text-sm opacity-50">
            Access all the post data endpoints
          </p>
        </a>

        <a
          href="/frontend/pages/comments"
          className="group rounded-lg border border-gray-300 transition-colors hover:bg-[#D7D3E6] hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30"
          style={{ padding: '10px', boxShadow: '2px 2px 0px rgba(0,0,0,0.2)' }}
        >
          <h2 className="mb-3 text-2xl font-semibold">
            Comments{' '}
            <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
              -&gt;
            </span>
          </h2>
          <p className="m-0 max-w-[30ch] text-sm opacity-50">
            Access all the comment data endpoints
          </p>
        </a>

        <a
          href="/frontend/pages/todos"
          className="group rounded-lg border border-gray-300 transition-colors hover:bg-[#E6DFD3] hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30"
          style={{ padding: '10px', boxShadow: '2px 2px 0px rgba(0,0,0,0.2)' }}
        >
          <h2 className="mb-3 text-2xl font-semibold">
            Todos{' '}
            <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
              -&gt;
            </span>
          </h2>
          <p className="m-0 max-w-[30ch] text-sm opacity-50">
            Access all the todo data endpoints
          </p>
        </a>
      </div>
    </main>
  )
}
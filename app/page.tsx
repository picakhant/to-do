import Link from 'next/link';

export default function Page() {
  return (
    <main className="min-h-screen w-full flex flex-col justify-center items-center px-6 text-center bg-gradient-to-b from-blue-200 to-slate-100">
      <div className="max-w-2xl space-y-6">
        <span className="inline-block px-3 py-1 text-sm font-medium text-blue-600 bg-blue-100 rounded-full">
          Welcome
        </span>

        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900">
          Build something simple and useful.
        </h1>

        <p className="text-lg text-slate-600">
          This is a demo landing page with a clean, full-screen hero section.
          Jump straight into the app to get started.
        </p>

        <div className="flex justify-center items-center gap-4 pt-2">
          <Link
            href="/home"
            className="bg-blue-500 hover:bg-blue-600 text-white font-medium px-6 py-3 rounded-lg transition"
          >
            Go to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
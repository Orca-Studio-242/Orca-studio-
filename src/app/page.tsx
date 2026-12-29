export default function Home() {
  return (
    <main className="min-h-screen bg-bg text-text flex flex-col items-center justify-center px-6">
      <h1 className="text-4xl font-bold mb-4">Quanta</h1>
      <p className="text-text-muted text-lg max-w-xl text-center mb-8">
        See exactly what your model can do, and what it costs you.
      </p>
      <a
        href="/chat"
        className="px-6 py-3 rounded-md bg-accent text-on-accent font-semibold"
      >
        Download Quanta
      </a>
    </main>
  );
}

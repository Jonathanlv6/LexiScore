function App() {
  const apiUrl = import.meta.env.VITE_API_URL ?? 'http://localhost:8000'

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-slate-100">
      <section className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/80 p-8 text-center shadow-xl">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
          <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
          Tailwind CSS Active
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white">LexiScore</h1>
        <p className="mt-2 text-sm text-slate-400">
          Frontend development workspace is ready.
        </p>
        <p className="mt-6 rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2 font-mono text-xs text-slate-300">
          API: {apiUrl}
        </p>
      </section>
    </main>
  )
}

export default App

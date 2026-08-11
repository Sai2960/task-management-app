export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <h1 className="mb-1 text-lg font-semibold sm:text-xl">Projects</h1>
      <p className="mb-6 text-sm text-[rgb(var(--muted))]">
        Shown for navigation parity with the design — full Project management is out of scope
        for this assessment, which focuses on the Task Management System.
      </p>

      <div className="rounded-card border border-dashed border-[rgb(var(--border))] p-10 text-center">
        <p className="text-sm text-[rgb(var(--muted))]">
          Nothing here yet. Head back to{' '}
          <a href="/board" className="text-accent hover:underline">
            Tasks
          </a>{' '}
          to manage your work.
        </p>
      </div>
    </main>
  );
}

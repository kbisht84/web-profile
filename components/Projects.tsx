import { getRepos, languageColors, type Repo } from "@/lib/github";

function RepoCard({ repo }: { repo: Repo }) {
  const color = repo.language ? languageColors[repo.language] : "#8b949e";
  const updated = new Date(repo.updated_at).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });

  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col bg-white/5 border border-white/5 rounded-xl p-5 hover:border-cyan-500/30 hover:bg-white/8 transition-all"
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <h3 className="font-semibold text-white group-hover:text-cyan-400 transition-colors text-sm leading-tight">
          {repo.name}
        </h3>
        <svg
          className="shrink-0 w-4 h-4 text-slate-600 group-hover:text-cyan-500 transition-colors mt-0.5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
          />
        </svg>
      </div>
      <p className="text-slate-400 text-xs leading-relaxed flex-1 mb-4">
        {repo.description ?? "No description provided."}
      </p>
      <div className="flex items-center justify-between text-xs text-slate-500">
        {repo.language && (
          <span className="flex items-center gap-1.5">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: color }}
            />
            {repo.language}
          </span>
        )}
        <span>Updated {updated}</span>
      </div>
    </a>
  );
}

export default async function Projects() {
  const repos = await getRepos("kbisht84");

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-cyan-400 text-sm font-mono tracking-widest uppercase mb-2">
            Open Source
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Latest Projects
          </h2>
          <p className="text-slate-400 mt-3 max-w-xl">
            Personal projects built across mobile, web, and AI — fetched live
            from GitHub.
          </p>
        </div>

        {repos.length === 0 ? (
          <p className="text-slate-500">Could not load repos right now.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {repos.map((repo) => (
              <RepoCard key={repo.id} repo={repo} />
            ))}
          </div>
        )}

        <div className="mt-8 text-center">
          <a
            href="https://github.com/kbisht84"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-400 transition-colors"
          >
            View all repositories on GitHub
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

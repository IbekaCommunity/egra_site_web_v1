import { Button } from '#/components/ui/button';
import { createFileRoute, Link, notFound } from '@tanstack/react-router';

type JobStatus = 'open' | 'closed';

type Job = {
  id: string;
  title: string;
  jobNumber: string;
  position: string;
  category: string;
  location: string;
  contract: string;
  status: JobStatus;
  postedAt: string;
  deadline: string;
  summary: string;
  description: string;
  requirements: string[];
  responsibilities: string[];
  created_at: string;
  salary?: string;
};

// --- Helpers ---
function toStringArray(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.filter((v): v is string => typeof v === 'string');
  }
  if (typeof value === 'string') {
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) {
        return parsed.filter((v): v is string => typeof v === 'string');
      }
    } catch {
      return value
        .split(/\r?\n/)
        .map((s) => s.trim())
        .filter(Boolean);
    }
  }
  return [];
}

function normalizeJob(raw: any): Job {
  return {
    id: raw.id,
    title: raw.title ?? raw.position ?? '',
    jobNumber: raw.jobNumber ?? raw.job_number ?? '',
    position: raw.position ?? '',
    category: raw.category ?? 'Général',
    location: raw.location ?? 'Non précisé',
    contract: raw.contract ?? '',
    status: raw.status === 'open' ? 'open' : 'closed',
    postedAt: raw.postedAt ?? raw.created_at ?? '',
    deadline: raw.deadline ?? '',
    summary: raw.summary ?? raw.description ?? '',
    description: raw.description ?? '',
    requirements: toStringArray(raw.requirements),
    responsibilities: toStringArray(raw.responsibilities),
    created_at: raw.created_at ?? '',
    salary: raw.salary ?? undefined,
  };
}

export const Route = createFileRoute('/{-$locale}/jobs/$jobId')({
  loader: async ({ params }) => {
    const res = await fetch(
      `http://localhost/mon-app/school_api/v.1/site-web/jobs/jb.php`,
      { method: 'GET' }
    );
    if (!res.ok) throw notFound();

    const data = await res.json();
    const JOBS = data?.jobs ?? [];
    const raw = JOBS.find((j: any) => j.jobNumber === params.jobId);
    if (!raw) throw notFound();

    return { job: normalizeJob(raw) };
  },
  head: ({ loaderData }) => {
    const job = loaderData?.job;
    return {
      meta: job
        ? [
            { title: `${job.title} — ${job.jobNumber || job.id} | EGRA International School` },
            { name: 'description', content: job.summary },
          ]
        : [],
    };
  },
  component: JobDetailPage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center">
      <h1 className="text-2xl font-bold">Offre introuvable</h1>
      <p className="mt-2 text-muted-foreground">
        Cette offre n’existe pas ou a été retirée.
      </p>
      <Button  className="mt-6">
        <Link to="/{-$locale}/jobs" params={{ locale: undefined }}>
          Retour aux offres
        </Link>
      </Button>
    </div>
  ),
});

function JobDetailPage() {
  const { job } = Route.useLoaderData() as { job: Job };
  const isOpen = job.status === 'open';

  return (
    <section className="mx-auto max-w-4xl px-4 py-12 md:px-6 md:py-16">
      <Link
        to="/{-$locale}/jobs"
        params={{ locale: undefined }}
        className="mb-6 inline-flex items-center text-sm text-muted-foreground hover:text-foreground"
      >
        ← Retour aux offres
      </Link>

      <header className="rounded-2xl border bg-card p-6 shadow-sm md:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-primary/10 px-2 py-0.5 font-mono text-xs font-semibold text-primary">
            {job.jobNumber || job.id}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${
              isOpen
                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                : 'bg-muted text-muted-foreground'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isOpen ? 'bg-emerald-500' : 'bg-muted-foreground/50'
              }`}
            />
            {isOpen ? 'En cours' : 'Terminée'}
          </span>
        </div>

        <h1 className="mt-3 text-2xl font-bold md:text-3xl">{job.title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {job.category} · {job.location} · {job.contract}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          Publié le {formatDate(job.postedAt)} · Échéance {formatDate(job.deadline)}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button>
            <Link to="/{-$locale}/career" params={{ locale: undefined }}>
              Postuler à cette offre
            </Link>
          </Button>
          <Button variant="outline">
            <a
              href={`/api/jobs/${encodeURIComponent(job.id)}/pdf`}
              target="_blank"
              rel="noopener noreferrer"
              download
            >
              Télécharger le PDF
            </a>
          </Button>
        </div>
      </header>

      <div className="mt-8 grid gap-8">
        <section>
          <h2 className="text-lg font-semibold">Description du poste</h2>
          <p className="mt-2 whitespace-pre-line text-sm text-muted-foreground">
            {job.description}
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold">Missions</h2>
          {job.responsibilities.length > 0 ? (
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
              {job.responsibilities.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-muted-foreground/70">Non précisé.</p>
          )}
        </section>

        <section>
          <h2 className="text-lg font-semibold">Profil recherché</h2>
          {job.requirements.length > 0 ? (
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
              {job.requirements.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-muted-foreground/70">Non précisé.</p>
          )}
        </section>

        {job.salary && (
          <section>
            <h2 className="text-lg font-semibold">Rémunération</h2>
            <p className="mt-2 text-sm text-muted-foreground">{job.salary}</p>
          </section>
        )}
      </div>
    </section>
  );
}

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return iso;
  }
}

 
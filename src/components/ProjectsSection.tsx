import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Code2,
  ExternalLink,
  FolderGit2,
  GitBranch,
  RefreshCw,
  Search,
  X,
} from 'lucide-react';
import {
  PORTFOLIO_CONFIG,
  ProjectCategory,
  ProjectItem,
  VERIFIED_PROJECTS,
} from '../data/portfolio';

type FilterType = 'All' | 'Featured' | ProjectCategory;

const FILTER_OPTIONS: { label: string; value: FilterType }[] = [
  { label: 'All Projects', value: 'All' },
  { label: 'Featured', value: 'Featured' },
  { label: 'AI & ML', value: 'Artificial Intelligence & Machine Learning' },
  { label: 'Data Science', value: 'Data Science & Analytics' },
  { label: 'Web Dev', value: 'Web Development' },
  { label: 'Architecture', value: 'Software Engineering & Architecture' },
  { label: 'Mobile', value: 'Mobile Development' },
  { label: 'Assignments', value: 'Programming & Academic Assignments' },
];

interface GitHubUser {
  login: string;
  name: string | null;
  bio: string | null;
  public_repos: number;
  html_url: string;
}

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  updated_at: string;
  pushed_at: string;
  html_url: string;
  homepage: string | null;
  fork: boolean;
}

function BookGenreSchematic() {
  const genres = [
    { name: 'Biography', weight: 0.84 },
    { name: 'Fantasy', weight: 0.91 },
    { name: 'Mystery', weight: 0.78 },
    { name: 'Romance', weight: 0.86 },
    { name: 'Science Fiction', weight: 0.94 },
  ];

  return (
    <div className="relative w-full h-full bg-[#08090D] p-5 flex flex-col justify-between overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 bg-tech-grid opacity-50 pointer-events-none" />
      <div className="relative flex items-center justify-between text-[11px] font-mono text-[#A1A1AA]">
        <span>ACADEMIC ML PROJECT</span>
        <span className="text-[#76FF03]">TEXT CLASSIFICATION</span>
      </div>

      <div className="relative my-auto space-y-2.5 py-2">
        {genres.map((genre, idx) => (
          <div key={genre.name} className="grid grid-cols-12 items-center gap-3">
            <span className="col-span-5 text-xs font-medium text-white/90 truncate">{genre.name}</span>
            <div className="col-span-5 h-1.5 bg-white/[0.06] rounded-sm overflow-hidden">
              <div
                className="h-full bg-[#76FF03]"
                style={{ width: `${genre.weight * 100}%`, opacity: 0.45 + idx * 0.12 }}
              />
            </div>
            <span className="col-span-2 text-right text-[11px] font-mono text-[#A1A1AA] tabular-nums">
              CLS
            </span>
          </div>
        ))}
      </div>

      <div className="relative flex items-center justify-between text-[11px] font-mono text-[#A1A1AA] border-t border-white/[0.06] pt-2.5">
        <span>BOOK DESCRIPTIONS</span>
        <span>PYTHON · ML</span>
      </div>
    </div>
  );
}

function CampusMobileSchematic({ title }: { title: string }) {
  const isMessenger = title.toLowerCase().includes('messenger');
  const cards = isMessenger
    ? [
        { code: '01', label: 'Supabase Auth & Profiles' },
        { code: '02', label: 'Realtime Chat Stream' },
        { code: '03', label: 'English ⇄ Urdu UI' },
        { code: '04', label: 'PostgreSQL Schemas' },
      ]
    : [
        { code: '01', label: 'Timetable & Courses' },
        { code: '02', label: 'Campus Notices' },
        { code: '03', label: 'Department Directory' },
        { code: '04', label: 'Student Services' },
      ];

  return (
    <div className="relative w-full h-full bg-[#08090D] p-5 flex flex-col justify-between overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 bg-tech-grid opacity-50 pointer-events-none" />
      <div className="relative flex items-center justify-between text-[11px] font-mono text-[#A1A1AA]">
        <span>FLUTTER · DART</span>
        <span className="text-[#76FF03]">ANDROID</span>
      </div>

      <div className="relative my-auto grid grid-cols-2 gap-2.5 py-2">
        {cards.map((item) => (
          <div key={item.code} className="rounded-md border border-[#27272A] bg-[#111318]/90 p-3">
            <span className="font-mono text-[10px] text-[#76FF03] tabular-nums">{item.code}</span>
            <p className="mt-1 text-xs font-medium text-white leading-snug">{item.label}</p>
          </div>
        ))}
      </div>

      <div className="relative flex items-center justify-between text-[11px] font-mono text-[#A1A1AA] border-t border-white/[0.06] pt-2.5">
        <span>MOBILE ARCHITECTURE</span>
        <span>{isMessenger ? 'PHASE 1 COMPLETE' : 'CONCEPT'}</span>
      </div>
    </div>
  );
}

function DataMlSchematic({ title, techs }: { title: string; techs: string[] }) {
  return (
    <div className="relative w-full h-full bg-[#08090D] p-5 flex flex-col justify-between overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 bg-tech-grid opacity-50 pointer-events-none" />
      <div className="relative flex items-center justify-between text-[11px] font-mono text-[#A1A1AA]">
        <span>NOTEBOOK PIPELINE</span>
        <span className="text-[#76FF03]">PYTHON · SKLEARN</span>
      </div>

      <div className="relative my-auto space-y-3 py-2">
        <div className="rounded-md border border-[#27272A] bg-[#111318]/90 p-3.5">
          <p className="text-xs font-mono text-[#76FF03] mb-1">PIPELINE WORKFLOW</p>
          <p className="text-xs text-white/90 font-medium leading-relaxed line-clamp-2">{title}</p>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {techs.slice(0, 3).map((t) => (
            <div
              key={t}
              className="rounded border border-[#27272A] bg-[#111318]/75 px-2.5 py-2 text-[11px] font-mono text-[#A1A1AA] truncate text-center"
            >
              {t}
            </div>
          ))}
        </div>
      </div>

      <div className="relative flex items-center justify-between text-[11px] font-mono text-[#A1A1AA] border-t border-white/[0.06] pt-2.5">
        <span>VERIFIED REPOSITORY</span>
        <span>DATA &amp; ML</span>
      </div>
    </div>
  );
}

function CodeWebSchematic({ title, techs }: { title: string; techs: string[] }) {
  return (
    <div className="relative w-full h-full bg-[#08090D] p-5 flex flex-col justify-between overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 bg-tech-grid opacity-50 pointer-events-none" />
      <div className="relative flex items-center justify-between text-[11px] font-mono text-[#A1A1AA]">
        <span>SOURCE MODULE</span>
        <span className="text-[#76FF03]">{techs[0]?.toUpperCase() || 'CODE'}</span>
      </div>

      <div className="relative my-auto rounded-md border border-[#27272A] bg-[#111318]/90 p-4 font-mono text-xs space-y-1.5">
        <p className="text-[#76FF03] truncate">{title}</p>
        <p className="text-[#A1A1AA] truncate">stack: {techs.slice(0, 3).join(' · ')}</p>
        <p className="text-white/70 truncate">owner: github.com/mubinotfound</p>
      </div>

      <div className="relative flex items-center justify-between text-[11px] font-mono text-[#A1A1AA] border-t border-white/[0.06] pt-2.5">
        <span>REPOSITORY ARCHIVE</span>
        <span>VERIFIED</span>
      </div>
    </div>
  );
}

function ProjectVisual({ project }: { project: ProjectItem }) {
  const [imgError, setImgError] = useState(false);

  if (project.visualType === 'svg-book') return <BookGenreSchematic />;
  if (project.visualType === 'svg-campus') return <CampusMobileSchematic title={project.title} />;
  if (project.visualType === 'svg-ml')
    return <DataMlSchematic title={project.title} techs={project.technologies} />;
  if (project.visualType === 'svg-code')
    return <CodeWebSchematic title={project.title} techs={project.technologies} />;

  if (project.image && !imgError) {
    return (
      <img
        src={project.image}
        alt={project.title}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
    );
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-[#08090D] p-6 text-center">
      <FolderGit2 className="w-8 h-8 text-[#76FF03]/80 mb-2" />
      <p className="text-sm font-medium text-white">{project.title}</p>
    </div>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<FilterType>('Featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Live GitHub Public REST API state
  const [ghUser, setGhUser] = useState<GitHubUser | null>(null);
  const [ghRepos, setGhRepos] = useState<GitHubRepo[]>([]);
  const [ghLoading, setGhLoading] = useState(true);
  const [ghError, setGhError] = useState<string | null>(null);

  const fetchGitHubData = async () => {
    setGhLoading(true);
    setGhError(null);
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${PORTFOLIO_CONFIG.githubUsername}`),
        fetch(
          `https://api.github.com/users/${PORTFOLIO_CONFIG.githubUsername}/repos?sort=updated&per_page=100`
        ),
      ]);

      if (userRes.status === 403 || userRes.status === 429 || reposRes.status === 403 || reposRes.status === 429) {
        setGhError(
          'GitHub API rate limit reached for this session. Showing verified local repository links above.'
        );
        return;
      }

      if (!userRes.ok || !reposRes.ok) {
        setGhError('Unable to reach GitHub API right now. Showing verified local portfolio data.');
        return;
      }

      const userData = (await userRes.json()) as GitHubUser;
      const reposData = (await reposRes.json()) as GitHubRepo[];

      setGhUser(userData);
      setGhRepos(Array.isArray(reposData) ? reposData : []);
    } catch {
      setGhError('Network error while fetching live GitHub repositories. Verified portfolio data remains available.');
    } finally {
      setGhLoading(false);
    }
  };

  useEffect(() => {
    fetchGitHubData();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const query = searchQuery.trim().toLowerCase();

  const filteredProjects = VERIFIED_PROJECTS.filter((project) => {
    const matchesCategory =
      filter === 'All'
        ? true
        : filter === 'Featured'
          ? project.featured
          : project.category === filter;

    if (!matchesCategory) return false;
    if (!query) return true;

    return (
      project.title.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query) ||
      project.technologies.some((t) => t.toLowerCase().includes(query)) ||
      project.category.toLowerCase().includes(query)
    );
  });

  const formatDate = (iso: string) => {
    try {
      return new Date(iso).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch {
      return iso.slice(0, 10);
    }
  };

  return (
    <section id="projects" className="py-20 sm:py-28 border-b border-[#27272A]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Header & Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-xs font-mono tracking-wider text-[#76FF03] mb-3">
              05 · PROJECT PORTFOLIO
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Verified Projects, Academic Work &amp; Repositories
            </h2>
            <p className="mt-3 text-base text-[#A1A1AA]">
              Curated from my CV and verified public repositories under{' '}
              <a
                href={PORTFOLIO_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-[#76FF03] underline underline-offset-4"
              >
                github.com/{PORTFOLIO_CONFIG.githubUsername}
              </a>
              .
            </p>
          </motion.div>

          {/* Search Bar & View All GitHub */}
          <div className="flex flex-wrap items-center gap-3">
            <label className="relative flex-1 sm:flex-initial">
              <span className="sr-only">Search projects</span>
              <Search className="w-4 h-4 text-[#A1A1AA] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by tech or title..."
                className="w-full sm:w-64 min-h-[42px] pl-9 pr-3 rounded-md border border-[#27272A] bg-[#111318] text-sm text-white placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#76FF03]"
              />
            </label>

            <a
              href={PORTFOLIO_CONFIG.githubReposUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-md border border-[#27272A] bg-[#111318] text-xs font-semibold text-white hover:border-[#76FF03] hover:text-[#76FF03] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>View All Projects</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mb-10 flex flex-wrap items-center gap-1.5 p-1.5 rounded-lg bg-[#111318] border border-[#27272A]"
        >
          {FILTER_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              role="tab"
              aria-selected={filter === option.value}
              onClick={() => setFilter(option.value)}
              className={`px-3 py-2 min-h-[40px] rounded-md text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#76FF03] ${
                filter === option.value
                  ? 'bg-[#76FF03] text-[#08090D] font-semibold'
                  : 'text-[#A1A1AA] hover:text-white'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>

        {/* Project Cards Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(idx * 0.04, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group rounded-xl border border-[#27272A] bg-[#111318] overflow-hidden flex flex-col hover:border-white/25 transition-colors duration-200"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`View details for ${project.title}`}
                  className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#27272A] bg-[#08090D] text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#76FF03]"
                >
                  <ProjectVisual project={project} />
                </button>

                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#A1A1AA] mb-2">
                      <span className="font-mono text-[#76FF03] tabular-nums">
                        {project.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{project.status}</span>
                    </div>

                    <h3 className="font-display text-xl font-semibold text-white group-hover:text-[#76FF03] transition-colors duration-150">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-left focus-visible:outline-2 focus-visible:outline-[#76FF03]"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="mt-2.5 text-sm text-[#A1A1AA] leading-relaxed">
                      {project.description}
                    </p>

                    <p className="mt-4 text-xs text-white/80 leading-relaxed">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>

                  {/* Card Footer Buttons */}
                  <div className="mt-6 pt-4 border-t border-[#27272A] flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-semibold text-white hover:text-[#76FF03] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[38px] flex items-center"
                    >
                      View Project
                    </button>

                    <div className="flex items-center gap-4">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-[#76FF03] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[38px]"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#76FF03] hover:text-[#8CFF33] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[38px]"
                        >
                          <Code2 className="w-3.5 h-3.5" />
                          <span>View Source Code</span>
                        </a>
                      ) : (
                        <span className="text-xs text-[#A1A1AA] whitespace-nowrap shrink-0">
                          Documentation / Concept
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-[#27272A] bg-[#111318] p-10 text-center">
            <p className="text-base font-medium text-white">No projects match your filter.</p>
            <button
              type="button"
              onClick={() => {
                setFilter('All');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 rounded-md bg-[#76FF03] text-[#08090D] text-xs font-semibold"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Dynamic Live GitHub Repository Explorer (GitHub Public REST API) */}
        <div className="mt-16 rounded-2xl border border-[#27272A] bg-[#111318] overflow-hidden">
          <div className="p-6 sm:p-8 border-b border-[#27272A] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#76FF03] mb-1.5">
                <GitBranch className="w-3.5 h-3.5" />
                <span>LIVE GITHUB REPOSITORY FEED</span>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
                @{PORTFOLIO_CONFIG.githubUsername} Public Repositories
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#A1A1AA]">
                {ghUser
                  ? `${ghUser.name || PORTFOLIO_CONFIG.name} · ${ghUser.public_repos} public repositories`
                  : 'Synchronized directly from GitHub public REST API'}
                {ghUser?.bio ? ` · "${ghUser.bio}"` : ''}
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={fetchGitHubData}
                disabled={ghLoading}
                className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-md border border-[#27272A] bg-[#08090D] text-xs font-medium text-white hover:border-[#76FF03] transition-colors duration-150 disabled:opacity-60 whitespace-nowrap"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${ghLoading ? 'animate-spin' : ''}`} />
                <span>{ghLoading ? 'Refreshing...' : 'Refresh'}</span>
              </button>

              <a
                href={PORTFOLIO_CONFIG.githubReposUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-md bg-[#76FF03] text-[#08090D] text-xs font-semibold hover:bg-[#8CFF33] transition-colors duration-150 whitespace-nowrap"
              >
                <span>Open GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            {ghLoading && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2, 3].map((skeleton) => (
                  <div
                    key={skeleton}
                    className="h-28 rounded-lg border border-[#27272A] bg-[#08090D] p-4 animate-pulse"
                  />
                ))}
              </div>
            )}

            {!ghLoading && ghError && (
              <div className="rounded-lg border border-[#27272A] bg-[#08090D] p-5 text-sm text-[#A1A1AA] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span>{ghError}</span>
                <button
                  type="button"
                  onClick={fetchGitHubData}
                  className="text-xs font-semibold text-[#76FF03] hover:underline self-start sm:self-auto"
                >
                  Retry Request
                </button>
              </div>
            )}

            {!ghLoading && !ghError && ghRepos.length === 0 && (
              <p className="text-sm text-[#A1A1AA]">
                No public repositories returned at this moment.
              </p>
            )}

            {!ghLoading && !ghError && ghRepos.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {ghRepos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-lg border border-[#27272A] bg-[#08090D] p-4 flex flex-col justify-between hover:border-[#76FF03]/60 transition-colors duration-150"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-sm font-semibold text-white group-hover:text-[#76FF03] transition-colors truncate">
                          {repo.name}
                        </h4>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#A1A1AA] group-hover:text-[#76FF03] shrink-0 mt-0.5" />
                      </div>
                      <p className="mt-1.5 text-xs text-[#A1A1AA] leading-relaxed line-clamp-2">
                        {repo.description || 'Public GitHub repository under @mubinotfound.'}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-[#A1A1AA]">
                      <span className="font-mono text-white/80">
                        {repo.language || 'Repository'}
                      </span>
                      <span className="tabular-nums">Updated {formatDate(repo.pushed_at || repo.updated_at)}</span>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Detailed Project Case Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-2xl border border-[#27272A] bg-[#111318] overflow-hidden my-auto max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="sticky top-4 float-right mr-4 mt-4 z-10 w-10 h-10 rounded-md bg-[#08090D]/90 border border-[#27272A] text-white flex items-center justify-center hover:border-[#76FF03] hover:text-[#76FF03] transition-colors duration-150"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="aspect-[16/8] w-full border-b border-[#27272A] bg-[#08090D]">
                <ProjectVisual project={selectedProject} />
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#A1A1AA] mb-2">
                    <span className="font-mono text-[#76FF03] tabular-nums">
                      PROJECT {selectedProject.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedProject.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedProject.status}</span>
                  </div>

                  <h3
                    id="project-modal-title"
                    className="font-display text-2xl sm:text-3xl font-bold text-white"
                  >
                    {selectedProject.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#27272A]">
                  <div>
                    <h4 className="text-xs font-mono tracking-wider text-[#76FF03] mb-2">
                      PROBLEM STATEMENT
                    </h4>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed">
                      {selectedProject.problemStatement}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-mono tracking-wider text-[#76FF03] mb-2">
                      MY CONTRIBUTION
                    </h4>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed">
                      {selectedProject.contribution}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#27272A]">
                  <div>
                    <h4 className="text-xs font-mono tracking-wider text-white/80 mb-2.5">
                      MAIN FEATURES
                    </h4>
                    <ul className="space-y-2">
                      {selectedProject.mainFeatures.map((feat) => (
                        <li
                          key={feat}
                          className="text-sm text-[#A1A1AA] flex items-start gap-2.5 leading-relaxed"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 w-1.5 h-1.5 bg-[#76FF03] shrink-0"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-mono tracking-wider text-white/80 mb-2.5">
                      LEARNING OUTCOMES
                    </h4>
                    <ul className="space-y-2">
                      {selectedProject.learningOutcomes.map((outcome) => (
                        <li
                          key={outcome}
                          className="text-sm text-[#A1A1AA] flex items-start gap-2.5 leading-relaxed"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 w-1.5 h-1.5 bg-white/50 shrink-0"
                          />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-5 border-t border-[#27272A] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md border border-[#27272A] bg-[#08090D] text-xs font-medium text-white/90"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-md border border-[#27272A] bg-[#08090D] text-white text-xs font-semibold hover:border-[#76FF03] transition-colors duration-150 whitespace-nowrap"
                      >
                        <span>Live Demonstration</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}

                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-md bg-[#76FF03] text-[#08090D] text-xs font-semibold hover:bg-[#8CFF33] transition-colors duration-150 whitespace-nowrap"
                      >
                        <span>View Source Code</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

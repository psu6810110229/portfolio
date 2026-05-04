import { useTranslations, useLocale } from 'next-intl';
import { projects } from '@/lib/projects';

export function Projects() {
  const t = useTranslations('projects');
  const locale = useLocale() as 'en' | 'th';

  const typeLabel = (type: string) => {
    if (type === 'team') return t('team');
    if (type === 'pair') return t('pair');
    return t('solo');
  };

  const statusLabel = (status: string) => {
    if (status === 'live') return t('live');
    if (status === 'archived') return t('archived');
    return t('inProgress');
  };

  const statusColor = (status: string) => {
    if (status === 'live') return 'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-950/30';
    if (status === 'in-progress') return 'text-brand bg-orange-50 dark:bg-orange-950/20';
    return 'text-muted bg-surface';
  };

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <p className="text-xs text-brand uppercase tracking-widest mb-2">{t('title')}</p>
        <p className="text-muted text-sm mb-10">{t('subtitle')}</p>

        <div className="space-y-4">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group p-6 rounded-2xl border border-border bg-surface hover:border-brand/50 transition-all duration-200"
            >
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <h3 className="font-semibold text-text text-base">
                      {project.title[locale]}
                    </h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColor(project.status)}`}>
                      {statusLabel(project.status)}
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded-full border border-border text-muted">
                      {typeLabel(project.type)} · {project.year}
                    </span>
                  </div>

                  <p className="text-muted text-sm leading-relaxed mb-4">
                    {project.description[locale]}
                  </p>

                  <div className="space-y-2">
                    <div className="flex flex-wrap gap-1.5 items-center">
                      <span className="text-xs text-muted/60 mr-1">{t('role')}:</span>
                      {project.role.map((r) => (
                        <span key={r} className="text-xs text-brand border border-brand/30 bg-brand/5 px-2 py-0.5 rounded-full">
                          {r}
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-1.5 items-center">
                      <span className="text-xs text-muted/60 mr-1">{t('stack')}:</span>
                      {project.stack.map((s) => (
                        <span key={s} className="text-xs text-muted border border-border px-2 py-0.5 rounded-full">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2 shrink-0">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-text transition-colors border border-border px-3 py-1.5 rounded-lg hover:border-text"
                    >
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/>
                      </svg>
                      {t('viewCode')}
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-white bg-brand hover:bg-brand-dark transition-colors px-3 py-1.5 rounded-lg"
                    >
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                        <polyline points="15 3 21 3 21 9"/>
                        <line x1="10" y1="14" x2="21" y2="3"/>
                      </svg>
                      {t('viewDemo')}
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

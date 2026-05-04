import { useTranslations } from 'next-intl';

const SKILLS = {
  frontend: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Vite', 'HTML/CSS'],
  backend:  ['NestJS', 'Node.js', 'TypeORM', 'PostgreSQL', 'REST API'],
  design:   ['Figma', 'UI/UX Design', 'User Research'],
  tools:    ['Git', 'GitHub', 'Docker', 'VS Code'],
};

export function Skills() {
  const t = useTranslations('skills');

  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <p className="text-xs text-brand uppercase tracking-widest mb-2">{t('title')}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-8">
          {(Object.entries(SKILLS) as [keyof typeof SKILLS, string[]][]).map(([cat, items]) => (
            <div key={cat}>
              <h3 className="text-sm font-medium text-muted mb-3 uppercase tracking-wider">
                {t(cat)}
              </h3>
              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 text-sm rounded-full border border-border text-text bg-surface"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import React, { useMemo, useState, useEffect } from 'react';
import { Section, Reveal, Icon } from './primitives';

/* ============================================================
   github.jsx — GitHub stats section (live public API)
   ============================================================ */

const USERNAME = 'GabrielArmond';

const LANG_COLORS = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Vue: '#41b883',
  CSS: '#563d7c',
  HTML: '#e34c26',
  Python: '#3572A5',
  'C++': '#f34b7d',
  Go: '#00ADD8',
  Rust: '#dea584',
  Dart: '#00B4AB',
};

function ContribHeatmap({ weeks }) {
  function level(v) {
    if (v === 0) return 'rgba(255,255,255,0.04)';
    if (v === 1) return 'color-mix(in oklch, var(--accent) 25%, transparent)';
    if (v === 2) return 'color-mix(in oklch, var(--accent) 45%, transparent)';
    if (v === 3) return 'color-mix(in oklch, var(--accent) 70%, transparent)';
    return 'var(--accent)';
  }

  return (
    <div className="overflow-hidden" style={{ maskImage: 'linear-gradient(90deg, transparent, #000 5%, #000 95%, transparent)' }}>
      <div className="grid grid-flow-col grid-rows-7 gap-[3px]" style={{ width: 'fit-content' }}>
        {weeks.flatMap((week, wi) =>
          week.map((day, di) => (
            <div
              key={`${wi}-${di}`}
              title={day ? `${day.date}: ${day.count}` : undefined}
              style={{
                width: 12, height: 12, borderRadius: 3,
                background: day ? level(day.level) : 'transparent',
                border: day ? '1px solid rgba(255,255,255,0.04)' : 'none',
              }}
            />
          ))
        )}
      </div>
    </div>
  );
}

// Group daily contributions into Sunday-first weeks (null = padding before the first day).
function toWeeks(days) {
  if (!days.length) return [];
  const pad = new Date(days[0].date + 'T00:00:00').getDay();
  const cells = [...Array(pad).fill(null), ...days];
  const weeks = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}

function RepoCard({ repo }) {
  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noreferrer"
      className="glass p-4 flex flex-col gap-2 h-full"
      style={{ borderRadius: 14 }}
    >
      <div className="flex items-center gap-2 text-[14px] font-medium" style={{ color: 'var(--text)' }}>
        <Icon name="github" size={13} />
        <span className="truncate">{repo.name}</span>
      </div>
      {repo.description ? (
        <p className="text-[12.5px]" style={{ color: 'var(--text-muted)', lineHeight: 1.5 }}>{repo.description}</p>
      ) : null}
      <div className="mt-auto flex items-center gap-4 text-[12px]" style={{ color: 'var(--text-dim)' }}>
        {repo.language ? (
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-2 h-2 rounded-full" style={{ background: LANG_COLORS[repo.language] || '#a1a1aa' }} />
            {repo.language}
          </span>
        ) : null}
        <span>★ {repo.stargazers_count}</span>
      </div>
    </a>
  );
}

function StatCard({ value, label, accent = false, loading }) {
  return (
    <div className="glass p-5">
      <div
        className="font-mono text-[32px] font-medium"
        style={{ color: accent ? 'var(--accent)' : 'var(--text)' }}
      >
        {loading ? '—' : value}
      </div>
      <div className="eyebrow mt-1">{label}</div>
    </div>
  );
}

function GitHubSection({ t, lang }) {
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [contrib, setContrib] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${USERNAME}`),
          fetch(`https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=updated`),
        ]);
        const userData = await userRes.json();
        const reposData = await reposRes.json();
        setUser(userData);
        setRepos(Array.isArray(reposData) ? reposData : []);
      } catch {
        // fallback to empty — UI handles gracefully
      } finally {
        setLoading(false);
      }
    }
    fetchData();

    fetch(`https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d && Array.isArray(d.contributions)) {
          setContrib({ total: d.total?.lastYear ?? 0, weeks: toWeeks(d.contributions) });
        }
      })
      .catch(() => {});
  }, []);

  const recentRepos = useMemo(() => (
    repos
      .filter((r) => !r.fork && r.name !== USERNAME)
      .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
      .slice(0, 4)
  ), [repos]);

  const { stars, langBars } = useMemo(() => {
    if (!repos.length) return { stars: 0, langBars: [] };

    const totalStars = repos.reduce((acc, r) => acc + (r.stargazers_count || 0), 0);

    const langCount = {};
    repos.forEach((r) => {
      if (r.language) langCount[r.language] = (langCount[r.language] || 0) + 1;
    });
    const total = Object.values(langCount).reduce((a, b) => a + b, 0);
    const bars = Object.entries(langCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, count]) => ({
        name,
        pct: Math.round((count / total) * 100),
        color: LANG_COLORS[name] || '#a1a1aa',
      }));

    return { stars: totalStars, langBars: bars };
  }, [repos]);

  const publicRepos = user?.public_repos ?? 0;
  const followers = user?.followers ?? 0;

  return (
    <Section id="github" kicker={t.github.eyebrow}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5">
          <Reveal>
            <h2 className="section-title">
              <span className="gradient-text">{t.github.title_a}</span>{' '}
              <em style={{ fontFamily: 'Instrument Serif, serif', fontStyle: 'italic', fontWeight: 400, color: 'var(--accent-2)' }}>{t.github.title_b}</em>
            </h2>
          </Reveal>
          <Reveal delay={80}><p className="mt-4 section-kicker">{t.github.sub}</p></Reveal>

          <Reveal delay={140}>
            <div className="mt-8 grid grid-cols-2 gap-3">
              <StatCard
                value={loading ? '—' : String(stars)}
                label={lang === 'pt' ? 'estrelas no GitHub' : 'GitHub stars'}
                loading={loading}
              />
              <StatCard
                value={loading ? '—' : String(publicRepos)}
                label={lang === 'pt' ? 'repositórios públicos' : 'public repositories'}
                accent
                loading={loading}
              />
              <StatCard
                value={loading ? '—' : String(followers)}
                label={lang === 'pt' ? 'seguidores' : 'followers'}
                loading={loading}
              />
            </div>
          </Reveal>

          <Reveal delay={200}>
            <a
              href={`https://github.com/${USERNAME}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost mt-6"
            >
              <Icon name="github" size={14} /> {t.github.view_profile}
              <Icon name="arrow-up-right" size={13} />
            </a>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          {contrib && (
          <Reveal delay={100}>
            <div className="glass-strong p-5 sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="eyebrow">@{USERNAME}</div>
                  <div className="text-[15px] font-medium mt-0.5" style={{ color: 'var(--text)' }}>
                    {contrib.total} {t.github.contribs}
                  </div>
                </div>
                <div className="hidden sm:flex items-center gap-2 text-[11px]" style={{ color: 'var(--text-dim)' }}>
                  <span>{lang === 'pt' ? 'menos' : 'less'}</span>
                  {[0, 1, 2, 3, 4].map((l) => (
                    <span key={l} style={{
                      width: 10, height: 10, borderRadius: 2,
                      background: ['rgba(255,255,255,0.04)', 'color-mix(in oklch, var(--accent) 25%, transparent)', 'color-mix(in oklch, var(--accent) 45%, transparent)', 'color-mix(in oklch, var(--accent) 70%, transparent)', 'var(--accent)'][l],
                    }} />
                  ))}
                  <span>{lang === 'pt' ? 'mais' : 'more'}</span>
                </div>
              </div>
              <ContribHeatmap weeks={contrib.weeks} />
            </div>
          </Reveal>
          )}

          {!loading && langBars.length > 0 && (
            <Reveal delay={160}>
              <div className="glass-strong p-5 sm:p-6 mt-4">
                <div className="eyebrow mb-3">{t.github.langs}</div>
                <div className="flex h-2.5 rounded-full overflow-hidden" style={{ background: 'var(--bg-soft)' }}>
                  {langBars.map((l) => (
                    <div key={l.name} title={`${l.name} ${l.pct}%`} style={{ width: `${l.pct}%`, background: l.color }} />
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                  {langBars.map((l) => (
                    <div key={l.name} className="flex items-center gap-1.5 text-[12.5px]" style={{ color: 'var(--text-muted)' }}>
                      <span className="inline-block w-2 h-2 rounded-full" style={{ background: l.color }} />
                      {l.name}
                      <span className="font-mono" style={{ color: 'var(--text-dim)' }}>{l.pct}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          )}

          {!loading && recentRepos.length > 0 && (
            <Reveal delay={200}>
              <div className="mt-4">
                <div className="eyebrow mb-3">{t.github.pinned}</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {recentRepos.map((r) => <RepoCard key={r.id} repo={r} />)}
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </Section>
  );
}

export { GitHubSection };

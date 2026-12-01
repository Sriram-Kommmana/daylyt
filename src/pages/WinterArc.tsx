import { useState, useMemo, type CSSProperties } from 'react';
import {
  BrainCircuit, ChevronDown, ChevronRight, Code2, ExternalLink, Flame, Server, Trophy, Zap,
} from 'lucide-react';
import { alive, db, save, remove, useLive } from '../lib/db';
import { LiveText } from '../components/ui';
import { useSelectedDate } from '../App';
import { relativeDay } from '../lib/date';
import type { ArcLog, ArcProgress, ArcTrack } from '../lib/types';
import { DSA_PROBLEMS, dsaProblemForSavedId } from '../data/dsaCatalog';
import { AI_ROADMAP, BACKEND_ROADMAP, type RoadmapTopic } from '../data/winterArc';
import GrindDsa from './GrindDsa';

// ─── Helpers ─────────────────────────────────────────────────────────────────

const arcId = (track: ArcTrack, itemId: string) => `arc:${track}:${itemId}`;
const arcLogId = (date: string) => `arclog:${date}`;

function totalItems(track: ArcTrack) {
  if (track === 'dsa') return DSA_PROBLEMS.length;
  if (track === 'ai') return AI_ROADMAP.reduce((s, t) => s + t.items.length, 0);
  return BACKEND_ROADMAP.reduce((s, t) => s + t.items.length, 0);
}

// ─── Track colours ───────────────────────────────────────────────────────────

const TRACK_COLOR: Record<ArcTrack, string> = {
  dsa:     '#4f46e5', // indigo
  ai:      '#0891b2', // cyan
  backend: '#059669', // emerald
};
const TRACK_LABEL: Record<ArcTrack, string> = {
  dsa:     'DSA',
  ai:      'AI Engineer',
  backend: 'Backend',
};

// ─── Progress ring (mini) ────────────────────────────────────────────────────

function MiniRing({ value, color, size = 44 }: { value: number; color: string; size?: number }) {
  const r = (size - 6) / 2;
  const circ = 2 * Math.PI * r;
  const pct = Math.min(1, Math.max(0, value));
  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }} aria-hidden>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--line-strong)" strokeWidth={5} />
      <circle
        cx={size / 2} cy={size / 2} r={r} fill="none"
        stroke={color} strokeWidth={5}
        strokeDasharray={circ}
        strokeDashoffset={circ * (1 - pct)}
        strokeLinecap="round"
        style={{ transition: 'stroke-dashoffset 0.4s ease' }}
      />
    </svg>
  );
}

// ─── Summary cards at the top ─────────────────────────────────────────────────

function TrackCard({ track, done, total, onClick, active }: {
  track: ArcTrack; done: number; total: number; onClick: () => void; active: boolean;
}) {
  const color = TRACK_COLOR[track];
  const Icon = track === 'dsa' ? Code2 : track === 'ai' ? BrainCircuit : Server;
  return (
    <button
      onClick={onClick}
      className="card"
      style={{
        textAlign: 'left', cursor: 'pointer',
        outline: active ? `2px solid ${color}` : undefined,
        outlineOffset: 2,
      }}
    >
      <div className="row between" style={{ marginBottom: 10 }}>
        <span className="card-title" style={{ color }}>
          <span
            className="icon-tile"
            style={{ '--c': color, width: 26, height: 26, borderRadius: 8 } as CSSProperties}
          >
            <Icon size={14} />
          </span>
          {TRACK_LABEL[track]}
        </span>
        <MiniRing value={done / (total || 1)} color={color} />
      </div>
      <div className="big" style={{ color }}>{done}<span className="unit">/ {total}</span></div>
      <div className="small muted" style={{ marginTop: 4 }}>{Math.round((done / (total || 1)) * 100)}% complete</div>
    </button>
  );
}

// ─── Roadmap Tab (shared for AI & Backend) ───────────────────────────────────

function RoadmapTab({ track, topics, doneIds }: {
  track: ArcTrack;
  topics: RoadmapTopic[];
  doneIds: Set<string>;
}) {
  const [open, setOpen] = useState<string | null>(null);
  const color = TRACK_COLOR[track];

  const toggle = async (itemId: string) => {
    const id = arcId(track, itemId);
    const existing = await db.arcProgress.get(id);
    if (existing && !existing.deleted) {
      await remove('arcProgress', id);
    } else {
      await save<ArcProgress>('arcProgress', { id, track, itemId });
    }
  };

  return (
    <div className="stack">
      {topics.map((section) => {
        const sectionDone = section.items.filter((i) => doneIds.has(arcId(track, i.id))).length;
        const isOpen = open === section.id;
        const pct = sectionDone / (section.items.length || 1);

        return (
          <div key={section.id} className="card flush" style={{ overflow: 'hidden' }}>
            <button
              className="row between"
              style={{ width: '100%', padding: '12px 15px', textAlign: 'left' }}
              onClick={() => setOpen(isOpen ? null : section.id)}
              aria-expanded={isOpen}
            >
              <span className="row" style={{ gap: 8 }}>
                {isOpen ? <ChevronDown size={16} className="faint" /> : <ChevronRight size={16} className="faint" />}
                <strong>{section.title}</strong>
              </span>
              <span className="row" style={{ gap: 8 }}>
                <span className="small" style={{ color, fontWeight: 600 }}>
                  {sectionDone}/{section.items.length}
                </span>
                <svg width={28} height={28} style={{ transform: 'rotate(-90deg)' }} aria-hidden>
                  <circle cx={14} cy={14} r={10} fill="none" stroke="var(--line-strong)" strokeWidth={3.5} />
                  <circle cx={14} cy={14} r={10} fill="none" stroke={color} strokeWidth={3.5}
                    strokeDasharray={2 * Math.PI * 10}
                    strokeDashoffset={2 * Math.PI * 10 * (1 - pct)}
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </button>

            {isOpen && (
              <ul style={{ borderTop: '1px solid var(--line)' }}>
                {section.items.map((item) => {
                  const id = arcId(track, item.id);
                  const done = doneIds.has(id);
                  return (
                    <li key={item.id} style={{ borderBottom: '1px solid var(--line)', opacity: done ? 0.6 : 1 }}>
                      <button
                        className="row"
                        style={{ gap: 10, width: '100%', padding: '10px 15px', textAlign: 'left' }}
                        onClick={() => void toggle(item.id)}
                        aria-pressed={done}
                      >
                        <span
                          className={`check${done ? ' on' : ''}`}
                          style={{ '--c': color } as CSSProperties}
                          aria-hidden
                        />
                        <span className={`grow clip small${done ? ' bold' : ''}`} style={{ textDecoration: done ? 'line-through' : undefined }}>
                          {item.title}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── Daily Log tab ────────────────────────────────────────────────────────────

function DailyLogTab({ date }: { date: string }) {
  const logs = useLive(() => db.arcLogs.where('date').between('2024-01-01', '2099-12-31', true, true).toArray().then(alive), []);
  const entry = useLive(async () => {
    const r = await db.arcLogs.get(arcLogId(date));
    return r && !r.deleted ? r : undefined;
  }, [date]);

  const update = (patch: Partial<ArcLog>) =>
    save<ArcLog>('arcLogs', {
      id: arcLogId(date),
      date,
      dsaNote: entry?.dsaNote,
      dsaSolved: entry?.dsaSolved,
      aiNote: entry?.aiNote,
      backendNote: entry?.backendNote,
      ...patch,
    });

  // Streak calculation — days with any log entry
  const streak = useMemo(() => {
    if (!logs) return 0;
    const dates = new Set(logs.map((l) => l.date));
    let count = 0;
    let cur = date;
    while (dates.has(cur)) {
      count++;
      // subtract 1 day
      const d = new Date(cur);
      d.setDate(d.getDate() - 1);
      cur = d.toISOString().slice(0, 10);
    }
    return count;
  }, [logs, date]);

  const fields: { key: keyof ArcLog; track: ArcTrack; label: string; placeholder: string }[] = [
    { key: 'dsaNote', track: 'dsa', label: 'DSA', placeholder: 'Which problems did you solve? Any patterns you learned?' },
    { key: 'aiNote', track: 'ai', label: 'AI Engineering', placeholder: 'What AI/ML concept or tool did you study today?' },
    { key: 'backendNote', track: 'backend', label: 'Backend', placeholder: 'Which backend topic did you work on?' },
  ];

  return (
    <div className="stack">
      {/* Streak */}
      <div className="card row" style={{ gap: 14 }}>
        <Flame size={22} style={{ color: 'var(--accent)', flex: 'none' }} />
        <div>
          <div className="bold">{streak} day{streak === 1 ? '' : 's'} in a row</div>
          <div className="small muted">Log something today to keep the streak alive</div>
        </div>
      </div>

      {/* DSA count */}
      <div className="card">
        <div className="card-head">
          <span className="card-title"><Code2 size={15} style={{ color: TRACK_COLOR.dsa }} /> Problems solved today</span>
        </div>
        <div className="stepper" style={{ maxWidth: 160 }}>
          <button aria-label="Decrease" onClick={() => void update({ dsaSolved: Math.max(0, (entry?.dsaSolved ?? 0) - 1) })}>−</button>
          <input
            type="number" min={0}
            value={entry?.dsaSolved ?? 0}
            onChange={(e) => void update({ dsaSolved: Number(e.target.value) })}
            aria-label="Number of DSA problems solved today"
          />
          <button aria-label="Increase" onClick={() => void update({ dsaSolved: (entry?.dsaSolved ?? 0) + 1 })}>+</button>
        </div>
      </div>

      {/* Notes per track */}
      {fields.map(({ key, track, label, placeholder }) => (
        <div key={key} className="card">
          <div className="card-head">
            <span className="card-title" style={{ color: TRACK_COLOR[track] }}>
              {track === 'dsa' ? <Code2 size={15} /> : track === 'ai' ? <BrainCircuit size={15} /> : <Server size={15} />}
              {label}
            </span>
            <span className="tiny faint">{relativeDay(date)}</span>
          </div>
          <LiveText
            key={date + key}
            multiline
            className="input"
            style={{ minHeight: 80 }}
            value={(entry?.[key] as string | undefined) ?? ''}
            placeholder={placeholder}
            onChange={(val) => void update({ [key]: val })}
          />
        </div>
      ))}

      {/* Past entries */}
      {logs && logs.length > 0 && (
        <div className="stack tight">
          <h2 style={{ marginBottom: 4 }}>Recent entries</h2>
          {[...logs]
            .sort((a, b) => b.date.localeCompare(a.date))
            .filter((l) => l.date !== date)
            .slice(0, 7)
            .map((l) => (
              <div key={l.id} className="card" style={{ padding: '12px 14px' }}>
                <div className="row between" style={{ marginBottom: 6 }}>
                  <span className="bold small">{relativeDay(l.date)}</span>
                  {l.dsaSolved != null && l.dsaSolved > 0 && (
                    <span className="small" style={{ color: TRACK_COLOR.dsa }}>
                      <Code2 size={12} style={{ display: 'inline', verticalAlign: 'middle' }} /> {l.dsaSolved} solved
                    </span>
                  )}
                </div>
                {l.dsaNote && <p className="small muted" style={{ marginBottom: 4 }}><strong style={{ color: TRACK_COLOR.dsa }}>DSA:</strong> {l.dsaNote}</p>}
                {l.aiNote && <p className="small muted" style={{ marginBottom: 4 }}><strong style={{ color: TRACK_COLOR.ai }}>AI:</strong> {l.aiNote}</p>}
                {l.backendNote && <p className="small muted"><strong style={{ color: TRACK_COLOR.backend }}>Backend:</strong> {l.backendNote}</p>}
              </div>
            ))}
        </div>
      )}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

type Tab = 'log' | ArcTrack;

export default function WinterArc() {
  const [date] = useSelectedDate();
  const [tab, setTab] = useState<Tab>('log');

  const progress = useLive(() => db.arcProgress.toArray().then(alive), []);
  const doneIds = useMemo(() => new Set((progress ?? []).map((p) => p.id)), [progress]);
  const dsaDoneIds = useMemo(() => {
    const ids = new Set<string>();
    for (const row of progress ?? []) {
      if (row.track !== 'dsa') continue;
      const problem = dsaProblemForSavedId(row.itemId);
      if (problem) ids.add(problem.id);
    }
    return ids;
  }, [progress]);

  const doneCounts = useMemo(() => ({
    dsa: dsaDoneIds.size,
    ai: (progress ?? []).filter((p) => p.track === 'ai').length,
    backend: (progress ?? []).filter((p) => p.track === 'backend').length,
  }), [dsaDoneIds, progress]);

  const totals = {
    dsa: totalItems('dsa'),
    ai: totalItems('ai'),
    backend: totalItems('backend'),
  };

  const TABS: { key: Tab; label: string }[] = [
    { key: 'log', label: '📓 Log' },
    { key: 'dsa', label: '💻 DSA' },
    { key: 'ai', label: '🤖 AI Eng' },
    { key: 'backend', label: '⚙️ Backend' },
  ];

  return (
    <>
      {/* Header */}
      <div className="page-head">
        <div className="grow">
          <div className="small muted row" style={{ gap: 6 }}>
            <Zap size={13} style={{ color: 'var(--accent)' }} />
            Daily Consistency &amp; Progress
          </div>
          <h1>Grind</h1>
        </div>
        <Trophy size={22} style={{ color: 'var(--focus)' }} />
      </div>

      {/* Track summary cards */}
      <div className="grid three" style={{ marginBottom: 16, display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 10 }}>
        {(['dsa', 'ai', 'backend'] as ArcTrack[]).map((t) => (
          <TrackCard
            key={t}
            track={t}
            done={doneCounts[t]}
            total={totals[t]}
            active={tab === t}
            onClick={() => setTab(t)}
          />
        ))}
      </div>

      {/* Tab bar */}
      <div className="seg" style={{ marginBottom: 14 }}>
        {TABS.map(({ key, label }) => (
          <button key={key} className={tab === key ? 'on' : ''} onClick={() => setTab(key)}>
            {label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {tab === 'log' && <DailyLogTab date={date} />}
      {tab === 'dsa' && <GrindDsa doneIds={dsaDoneIds} color={TRACK_COLOR.dsa} />}
      {tab === 'ai' && <RoadmapTab track="ai" topics={AI_ROADMAP} doneIds={doneIds} />}
      {tab === 'backend' && <RoadmapTab track="backend" topics={BACKEND_ROADMAP} doneIds={doneIds} />}

      {/* Attribution */}
      <div className="small faint center" style={{ marginTop: 24, padding: '0 16px' }}>
        DSA: Striver&apos;s A2Z · Love Babbar 450 ·{' '}
        <a href="https://learnyard.com/practice/dsa" target="_blank" rel="noopener noreferrer" className="small" style={{ color: TRACK_COLOR.dsa }}>
          LearnYard <ExternalLink size={10} style={{ display: 'inline', verticalAlign: 'middle' }} />
        </a>
        {' '}·{' '}
        <a href="https://roadmap.sh/backend" target="_blank" rel="noopener noreferrer" className="small" style={{ color: TRACK_COLOR.backend }}>
          roadmap.sh/backend <ExternalLink size={10} style={{ display: 'inline', verticalAlign: 'middle' }} />
        </a>
        {' '}·{' '}
        <a href="https://ai-engineer-roadmap-2026.vercel.app/" target="_blank" rel="noopener noreferrer" className="small" style={{ color: TRACK_COLOR.ai }}>
          AI Engineer 2026 <ExternalLink size={10} style={{ display: 'inline', verticalAlign: 'middle' }} />
        </a>
      </div>
    </>
  );
}

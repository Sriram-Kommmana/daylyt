import { useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import { Check, ChevronDown, ChevronRight, Code2, ExternalLink, Search } from 'lucide-react';
import { Empty, Progress, useToast } from '../components/ui';
import { DSA_DIFFICULTIES, DSA_PROBLEMS, DSA_TOPICS, type DsaDifficulty, type DsaProblem } from '../data/dsaCatalog';
import { DSA_ROADMAP, DSA_ROADMAP_PROBLEMS } from '../data/dsaRoadmap';
import { toggleDsaProgress } from '../lib/db';
import { index, search as searchIndex } from '../lib/search';

type DsaFilter = 'all' | 'todo' | 'done' | DsaDifficulty;

const FILTERS: { key: DsaFilter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'todo', label: 'To do' },
  { key: 'done', label: 'Solved' },
  ...DSA_DIFFICULTIES.map((difficulty) => ({ key: difficulty, label: difficulty })),
];
const DIFFICULTY_COLOR: Record<DsaDifficulty, string> = { Easy: 'var(--good)', Medium: 'var(--focus)', Hard: 'var(--bad)' };
const SOURCE_LABEL = { striver: 'TUF', babbar: 'Babbar', learnyard: 'LearnYard', leetcode: 'LeetCode' };
const topicTitle = new Map(DSA_TOPICS.map((topic) => [topic.id, topic.title]));
const catalogIndex = index(DSA_PROBLEMS, (p) => p.title, (p) => [topicTitle.get(p.topic), p.lc, ...p.aliases].join(' '));

interface ProblemListProps {
  doneIds: ReadonlySet<string>;
  onToggle: (problem: DsaProblem) => void;
}

function ProblemList({ problems, doneIds, onToggle }: ProblemListProps & { problems: DsaProblem[] }) {
  return (
    <ul className="dsa-problems">
      {problems.map((problem) => {
        const { id, title, difficulty, lc, url, sources } = problem;
        const done = doneIds.has(id);
        const practiceUrl = url ?? (lc ? `https://leetcode.com/problems/${lc}/` : undefined);
        return (
          <li key={id} className="dsa-problem row between">
            <button
              type="button"
              className="row dsa-solve"
              onClick={() => onToggle(problem)}
              aria-pressed={done}
              aria-label={`Mark ${title} ${done ? 'unsolved' : 'solved'}`}
            >
              <span className={`check${done ? ' on' : ''}`} aria-hidden="true">{done && <Check size={14} />}</span>
              <span className={`small dsa-problem-title${done ? ' dsa-solved' : ''}`}>{title}</span>
            </button>
            <span className="row dsa-problem-meta">
              <span className="tiny faint dsa-source">{sources.map((source) => SOURCE_LABEL[source]).join(' · ')}</span>
              <span className="tiny bold" style={{ color: DIFFICULTY_COLOR[difficulty] }}>{difficulty}</span>
              <a
                className="icon-btn sm"
                href={practiceUrl ?? `https://leetcode.com/problemset/all/?search=${encodeURIComponent(title)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={practiceUrl ? `Open ${title}` : `Search LeetCode for ${title}`}
                title={practiceUrl ? 'Open practice problem' : 'Search LeetCode'}
              >
                <ExternalLink size={14} />
              </a>
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function TopicCard({ title, count, total, open, onClick, children }: {
  title: string;
  count: number;
  total: number;
  open: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <div className="card flush">
      <button type="button" className="row between dsa-topic-button" aria-expanded={open} onClick={onClick}>
        <span className="row">
          {open ? <ChevronDown size={16} className="faint" /> : <ChevronRight size={16} className="faint" />}
          <strong>{title}</strong>
        </span>
        <span className="small dsa-topic-count nowrap tabular">{count}/{total} <span className="muted">solved</span></span>
      </button>
      {open && children}
    </div>
  );
}

function Roadmap({ color, doneIds, onToggle }: ProblemListProps & { color: string }) {
  const [open, setOpen] = useState<string | null>(DSA_ROADMAP[0].patterns[0].id);
  const total = DSA_ROADMAP_PROBLEMS.length;
  const done = DSA_ROADMAP_PROBLEMS.filter((problem) => doneIds.has(problem.id)).length;

  return (
    <div className="stack loose">
      <div className="card stack tight">
        <div className="row between wrap">
          <h2>Interview practice</h2>
          <span className="small bold dsa-topic-count tabular">{done}/{total} solved</span>
        </div>
        <Progress value={done / total} color={color} />
        <p className="small muted">For each problem, explain your approach, give the time and space complexity, and test an edge case.</p>
      </div>
      {DSA_ROADMAP.map((stage) => (
        <section key={stage.title} className="stack tight">
          <h3 className="dsa-stage-title">{stage.title}</h3>
          {stage.patterns.map(({ id, title, learn, problems }) => (
            <TopicCard
              key={id}
              title={title}
              count={problems.filter((problem) => doneIds.has(problem.id)).length}
              total={problems.length}
              open={open === id}
              onClick={() => setOpen(open === id ? null : id)}
            >
              <p className="small muted dsa-pattern-description">{learn}</p>
              <ProblemList problems={problems} doneIds={doneIds} onToggle={onToggle} />
            </TopicCard>
          ))}
        </section>
      ))}
    </div>
  );
}

function Catalog({ doneIds, onToggle }: ProblemListProps) {
  const [open, setOpen] = useState<string | null>();
  const [filter, setFilter] = useState<DsaFilter>('all');
  const [query, setQuery] = useState('');
  const matches = useMemo(() => new Set(searchIndex(catalogIndex, query).map(({ id }) => id)), [query]);

  const shown = DSA_TOPICS.map((topic) => ({
    ...topic,
    visible: topic.problems.filter((problem) => {
      if (!matches.has(problem.id)) return false;
      if (filter === 'todo') return !doneIds.has(problem.id);
      if (filter === 'done') return doneIds.has(problem.id);
      return filter === 'all' || filter === problem.difficulty;
    }),
  })).filter((topic) => topic.visible.length > 0);
  const visibleCount = shown.reduce((sum, topic) => sum + topic.visible.length, 0);

  return (
    <div className="stack">
      <label className="search">
        <Search size={15} aria-hidden="true" />
        <input
          className="input"
          type="search"
          aria-label="Search DSA problems"
          placeholder="Search problems or topics"
          value={query}
          onChange={(event) => { setQuery(event.target.value); setOpen(undefined); }}
        />
      </label>
      <div className="chips wrap" role="group" aria-label="Filter DSA problems">
        {FILTERS.map(({ key, label }) => (
          <button
            key={key}
            type="button"
            className={`chip${filter === key ? ' on' : ''}`}
            aria-pressed={filter === key}
            onClick={() => { setFilter(key); setOpen(undefined); }}
          >{label}</button>
        ))}
      </div>
      <p className="small muted" role="status">{visibleCount.toLocaleString()} {visibleCount === 1 ? 'problem' : 'problems'}</p>
      {shown.length === 0 && <Empty icon={<Code2 size={22} />} title="No matching problems" />}
      {shown.map((topic) => {
        const isOpen = open === topic.id || (open === undefined && Boolean(query.trim()) && shown[0] === topic);
        return (
          <TopicCard
            key={topic.id}
            title={topic.title}
            count={topic.visible.filter((problem) => doneIds.has(problem.id)).length}
            total={topic.visible.length}
            open={isOpen}
            onClick={() => setOpen(isOpen ? null : topic.id)}
          >
            <ProblemList problems={topic.visible} doneIds={doneIds} onToggle={onToggle} />
          </TopicCard>
        );
      })}
    </div>
  );
}

export default function GrindDsa({ doneIds, color }: { doneIds: ReadonlySet<string>; color: string }) {
  const [view, setView] = useState<'roadmap' | 'catalog'>('roadmap');
  const { toast } = useToast();
  const toggle = (problem: DsaProblem) => {
    void toggleDsaProgress(problem.id, problem.duplicateIds).catch(() => toast('Could not update DSA progress'));
  };

  return (
    <section className="stack" aria-label="DSA practice" style={{ '--c': color } as CSSProperties}>
      <div className="seg" role="group" aria-label="DSA view">
        <button type="button" className={view === 'roadmap' ? 'on' : ''} aria-pressed={view === 'roadmap'} onClick={() => setView('roadmap')}>
          Interview roadmap
        </button>
        <button type="button" className={view === 'catalog' ? 'on' : ''} aria-pressed={view === 'catalog'} onClick={() => setView('catalog')}>
          Full catalog
        </button>
      </div>
      {view === 'roadmap'
        ? <Roadmap doneIds={doneIds} onToggle={toggle} color={color} />
        : <Catalog doneIds={doneIds} onToggle={toggle} />}
    </section>
  );
}

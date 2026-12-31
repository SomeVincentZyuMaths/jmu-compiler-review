import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpenCheck,
  ChevronDown,
  ClipboardCheck,
  Code2,
  Eye,
  EyeOff,
  FileCode2,
  FlaskConical,
  Lightbulb,
  RotateCcw,
  Search,
} from 'lucide-react';
import type { AppRoute } from '../data/chapters';
import { HOMEWORK_SETS, LAB_GUIDES, type DiagramKey, type HwProblem } from '../data/practice';
import {
  T1ChomskyHierarchyGraph,
  T1DoubleAGraph,
  T1DfaVsPdaGraph,
  T1EvenZeroGraph,
  T4EquivalenceGraph,
  T11DfaGraph,
  T11NfaGraph,
  T11OriginalNfaGraph,
  T13CounterExampleGraph,
  T14DfaGraph,
  T14OptionsGridGraph,
} from '../components/diagrams/Hw2AutomataDiagrams';
import { T11SubsetConstructionDemo } from '../components/diagrams/T11SubsetConstructionDemo';
import { Hw3T10Ll1Demo } from '../components/diagrams/Hw3T10Ll1Demo';
import { Hw3T45Part1Quiz, Hw3T45Part2Quiz } from '../components/diagrams/Hw3T45ClozeQuiz';

interface PracticePageProps {
  onNavigate: (r: AppRoute) => void;
}

type TabKey = 'homework' | 'labs';

const QUIZ_STORAGE_KEY = 'compiler-practice-quiz-v1';

interface ParsedQuiz {
  kind: 'choice' | 'judge';
  stem: string;
  options: { label: string; text: string }[];
  answerIndex: number;
  answerLetter: string;
}

function renderDiagram(key?: DiagramKey): React.ReactNode {
  switch (key) {
    case 't1-even-zero':
      return <T1EvenZeroGraph />;
    case 't1-dfa-vs-pda':
      return <T1DfaVsPdaGraph />;
    case 't1-chomsky':
      return <T1ChomskyHierarchyGraph />;
    case 't1-double-a':
      return <T1DoubleAGraph />;
    case 't4-equiv':
      return <T4EquivalenceGraph />;
    case 't11-nfa-raw':
      return <T11OriginalNfaGraph />;
    case 't11-nfa':
      return <T11NfaGraph />;
    case 't11-subset-demo':
      return <T11SubsetConstructionDemo />;
    case 't11-dfa':
      return <T11DfaGraph />;
    case 't13-counter':
      return <T13CounterExampleGraph />;
    case 't14-options':
      return <T14OptionsGridGraph />;
    case 't14-dfa':
      return <T14DfaGraph />;
    case 'hw3-t10-ll1':
      return <Hw3T10Ll1Demo />;
    case 'hw3-t45-1':
      return <Hw3T45Part1Quiz />;
    case 'hw3-t45-2':
      return <Hw3T45Part2Quiz />;
    default:
      return null;
  }
}

function renderInlineCode(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  if (parts.length === 1) return text;
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length >= 4) {
      return (
        <strong key={idx} className="font-bold">
          {renderInlineCode(part.slice(2, -2))}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      return (
        <code
          key={idx}
          className="mx-0.5 rounded bg-slate-200/80 px-1 py-0.5 font-mono text-[0.9em] text-indigo-800 dark:bg-slate-800/90 dark:text-indigo-200"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

function parseInteractiveQuiz(p: HwProblem): ParsedQuiz | null {
  if (p.type === '判断题') {
    const isTrue = p.answer.trim().startsWith('√');
    const isFalse = p.answer.trim().startsWith('×');
    if (!isTrue && !isFalse) return null;
    return {
      kind: 'judge',
      stem: p.fullPrompt.trim(),
      options: [
        { label: '√', text: '√ 正确' },
        { label: '×', text: '× 错误' },
      ],
      answerIndex: isTrue ? 0 : 1,
      answerLetter: isTrue ? '√' : '×',
    };
  }

  if (p.type === '单选题') {
    const ans = p.answer.trim().toUpperCase();
    const ansIdx = ['A', 'B', 'C', 'D'].indexOf(ans);
    if (ansIdx === -1) return null;
    const m = p.fullPrompt.match(
      /^([\s\S]*?)\s*A[．.]\s*([\s\S]+?)\s+B[．.]\s*([\s\S]+?)\s+C[．.]\s*([\s\S]+?)\s+D[．.]\s*([\s\S]+?)\s*$/,
    );
    if (!m) return null;
    return {
      kind: 'choice',
      stem: m[1].trim(),
      options: [
        { label: 'A', text: `A. ${m[2].trim()}` },
        { label: 'B', text: `B. ${m[3].trim()}` },
        { label: 'C', text: `C. ${m[4].trim()}` },
        { label: 'D', text: `D. ${m[5].trim()}` },
      ],
      answerIndex: ansIdx,
      answerLetter: ans,
    };
  }

  return null;
}

function renderStemWithBlank(
  stem: string,
  pickedLabel?: string,
  isCorrect?: boolean,
): React.ReactNode {
  const blankRegex = /(_{3,}|（\s{2,}）)/g;
  const parts = stem.split(blankRegex);
  if (parts.length === 1) return stem;
  return parts.map((part, idx) => {
    if (!blankRegex.test(part)) {
      blankRegex.lastIndex = 0;
      return part;
    }
    blankRegex.lastIndex = 0;
    const isParen = part.startsWith('（');
    if (!pickedLabel) {
      return (
        <span
          key={idx}
          className="mx-1 inline-block min-w-[3.2rem] border-b-2 border-cyan-500/70 text-center font-mono text-xs text-cyan-600 dark:text-cyan-400"
        >
          {isParen ? '（ ? ）' : '____'}
        </span>
      );
    }
    return (
      <span
        key={idx}
        className={`mx-1 inline-flex min-w-[2.4rem] items-center justify-center rounded px-2 py-0.5 font-mono text-xs font-bold ${
          isCorrect
            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
            : 'bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-300'
        }`}
      >
        {isParen ? `（ ${pickedLabel} ）` : pickedLabel}
      </span>
    );
  });
}

function readPracticeParams(): { tab: TabKey; hw: number | 'all'; q: string } {
  const hash = window.location.hash;
  const qs = hash.includes('?') ? hash.split('?')[1] : '';
  const sp = new URLSearchParams(qs);
  const tabRaw = sp.get('tab');
  const tab: TabKey = tabRaw === 'labs' ? 'labs' : 'homework';
  const hwRaw = (sp.get('hw') || '').replace(/^hw/i, '').trim();
  const hwNum = Number(hwRaw);
  const hw: number | 'all' = Number.isInteger(hwNum) && hwNum >= 1 && hwNum <= 8 ? hwNum : 'all';
  const q = (sp.get('q') || '').trim();
  return { tab, hw, q };
}

function writePracticeParams(params: { tab?: TabKey; hw?: number | 'all'; q?: string }) {
  const sp = new URLSearchParams();
  if (params.tab) sp.set('tab', params.tab);
  if (params.hw && params.hw !== 'all') sp.set('hw', String(params.hw));
  if (params.q) sp.set('q', params.q);
  const qs = sp.toString();
  const next = qs ? `#/practice?${qs}` : '#/practice';
  if (window.location.hash !== next) {
    window.history.replaceState(null, '', next);
  }
}

export const PracticePage: React.FC<PracticePageProps> = ({ onNavigate }) => {
  const initParams = useMemo(() => readPracticeParams(), []);
  const [tab, setTab] = useState<TabKey>(initParams.tab);
  const [hwFilter, setHwFilter] = useState<number | 'all'>(initParams.hw);
  const [highlightKey, setHighlightKey] = useState<string>('');
  const [query, setQuery] = useState('');
  const [openHw, setOpenHw] = useState<Record<string, boolean>>(() => {
    const base: Record<string, boolean> = { hw1: true, hw2: true };
    if (initParams.hw !== 'all') base[`hw${initParams.hw}`] = true;
    return base;
  });
  const [openLab, setOpenLab] = useState<Record<string, boolean>>({ lab1: true, lab2: true, lab4: true });
  const [revealedAns, setRevealedAns] = useState<Record<string, boolean>>({});
  const [revealedCode, setRevealedCode] = useState<Record<string, boolean>>({});
  const [pickedOptions, setPickedOptions] = useState<Record<string, number>>(() => {
    try {
      const raw = window.localStorage.getItem(QUIZ_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, number>) : {};
    } catch {
      return {};
    }
  });

  // Sync URL hash params → state + smooth scroll to target problem
  useEffect(() => {
    const applyParams = () => {
      const { tab: t, hw, q } = readPracticeParams();
      setTab(t);
      setHwFilter(hw);
      if (hw !== 'all') setOpenHw((prev) => ({ ...prev, [`hw${hw}`]: true }));
      if (q && hw !== 'all') {
        const targetId = `prob-hw${hw}-${q}`;
        setHighlightKey(`hw${hw}-${q}`);
        window.setTimeout(() => {
          const el = document.getElementById(targetId);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 120);
        window.setTimeout(() => setHighlightKey(''), 2600);
      }
    };
    applyParams();
    window.addEventListener('hashchange', applyParams);
    return () => window.removeEventListener('hashchange', applyParams);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(pickedOptions));
    } catch {
      // ignore storage quota errors
    }
  }, [pickedOptions]);

  const toggleAns = (key: string) =>
    setRevealedAns((prev) => ({ ...prev, [key]: !prev[key] }));

  const toggleCode = (key: string) =>
    setRevealedCode((prev) => ({ ...prev, [key]: !prev[key] }));

  const setHwAllAns = (hwId: string, probCodes: string[], value: boolean) => {
    setRevealedAns((prev) => {
      const next = { ...prev };
      for (const code of probCodes) next[`${hwId}-${code}`] = value;
      return next;
    });
  };

  const resetHwQuiz = (hwId: string, probCodes: string[]) => {
    setPickedOptions((prev) => {
      const next = { ...prev };
      for (const code of probCodes) delete next[`${hwId}-${code}`];
      return next;
    });
  };

  const filteredHw = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HOMEWORK_SETS.filter((hw) => {
      if (hwFilter !== 'all' && hw.num !== hwFilter) return false;
      if (!q) return true;
      const hay = [
        hw.title,
        hw.assigned,
        hw.focus,
        ...hw.problems.map((p) => `${p.code} ${p.type} ${p.title} ${p.fullPrompt} ${p.hints.join(' ')} ${p.answer}`),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [hwFilter, query]);

  const filteredLabs = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return LAB_GUIDES;
    return LAB_GUIDES.filter((lab) => {
      const hay = [
        lab.title,
        lab.envAndTools,
        lab.rawRequirement,
        lab.bigPicture,
        lab.realFiles.join(' '),
        ...lab.steps.map((s) => `${s.title} ${s.approach} ${s.examLink} ${s.keyPoints.join(' ')}`),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [query]);

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      {/* 头部 */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <button
            type="button"
            onClick={() => onNavigate('hub')}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            返回总览
          </button>
          <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 font-semibold text-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-300">
            一题一解 · 选择/判断支持交互填空 · 答案默认隐藏
          </span>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="flex items-center gap-2.5 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              <BookOpenCheck className="h-7 w-7 text-indigo-600 dark:text-indigo-400" />
              作业与实验刷题 &amp; Coding 工坊
            </h1>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400">
              所有选择/判断题已拆成<strong>一题一卡可点击作答</strong>（点完自动填入横线/括号并判对错，进度存入本地）；简答/计算/实验均先给<strong>思路与行号指引</strong>，点按钮再看完整答案！
            </p>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜题号、SLR(1)、四元式、Flex..."
              className="w-full rounded-xl border border-slate-300 bg-white py-2 pr-3 pl-9 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>
        </div>

        {/* 主 Tab 切换 */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setTab('homework')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
              tab === 'homework'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-800 dark:hover:bg-slate-800'
            }`}
          >
            <ClipboardCheck className="h-4 w-4" />
            8 次作业（一题一解）
          </button>
          <button
            type="button"
            onClick={() => setTab('labs')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
              tab === 'labs'
                ? 'bg-cyan-600 text-white shadow-sm'
                : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-800 dark:hover:bg-slate-800'
            }`}
          >
            <FlaskConical className="h-4 w-4" />
            4 次实验（思路 + 行号指引）
          </button>
        </div>
      </div>

      {/* TAB 1: 8 次作业 */}
      {tab === 'homework' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setHwFilter('all');
                writePracticeParams({ tab: 'homework', hw: 'all' });
              }}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                hwFilter === 'all'
                  ? 'bg-slate-900 text-white dark:bg-indigo-600'
                  : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-800'
              }`}
            >
              全部 (8)
            </button>
            {HOMEWORK_SETS.map((hw) => (
              <button
                key={hw.id}
                type="button"
                onClick={() => {
                  setHwFilter(hw.num);
                  setOpenHw((p) => ({ ...p, [hw.id]: true }));
                  writePracticeParams({ tab: 'homework', hw: hw.num });
                }}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  hwFilter === hw.num
                    ? 'bg-slate-900 text-white dark:bg-indigo-600'
                    : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-800'
                }`}
              >
                第 {hw.num} 次
              </button>
            ))}
          </div>

          {filteredHw.map((hw) => {
            const isOpen = !!openHw[hw.id] || hwFilter !== 'all' || !!query.trim();
            const codes = hw.problems.map((p) => p.code);
            const allRevealed = codes.every((c) => !!revealedAns[`${hw.id}-${c}`]);
            const objCodes = hw.problems.filter((p) => parseInteractiveQuiz(p) !== null).map((p) => p.code);
            const objDone = objCodes.filter((c) => typeof pickedOptions[`${hw.id}-${c}`] === 'number').length;

            return (
              <section
                key={hw.id}
                id={`sec-${hw.id}`}
                data-toc-title={hw.title}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/75"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-4 sm:px-5">
                  <button
                    type="button"
                    onClick={() => setOpenHw((p) => ({ ...p, [hw.id]: !p[hw.id] }))}
                    aria-expanded={isOpen}
                    className="flex min-w-0 flex-1 items-start gap-3 text-left"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-[11px]">
                        <span className="rounded bg-indigo-600 px-2 py-0.5 font-mono font-bold text-white">
                          HW{hw.num}
                        </span>
                        <span className="rounded bg-slate-100 px-2 py-0.5 font-mono font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                          {hw.assigned}
                        </span>
                        <span className="rounded bg-indigo-50 px-2 py-0.5 font-mono text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                          {hw.problems.length} 张题卡
                        </span>
                        {objCodes.length > 0 && (
                          <span className="rounded bg-emerald-50 px-2 py-0.5 font-mono text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                            客观已刷 {objDone}/{objCodes.length}
                          </span>
                        )}
                        <span className="font-mono text-slate-400">截止 {hw.deadline}</span>
                      </div>
                      <h2 className="text-sm font-bold text-slate-900 sm:text-base dark:text-white">
                        {hw.title}
                      </h2>
                      <div className="text-xs text-slate-500 dark:text-slate-400">{hw.focus}</div>
                    </div>
                    <ChevronDown
                      className={`mt-1 ml-auto h-5 w-5 shrink-0 text-indigo-600 transition-transform duration-200 dark:text-indigo-400 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="flex shrink-0 items-center gap-1.5">
                      {objDone > 0 && (
                        <button
                          type="button"
                          onClick={() => resetHwQuiz(hw.id, objCodes)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                        >
                          <RotateCcw className="h-3 w-3" />
                          重刷
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setHwAllAns(hw.id, codes, !allRevealed)}
                        className="inline-flex items-center gap-1 rounded-lg border border-emerald-300/80 bg-emerald-50/70 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 transition hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-900/60"
                      >
                        {allRevealed ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                        {allRevealed ? '隐藏本套答案' : '展开本套答案'}
                      </button>
                    </div>
                  )}
                </div>

                <div className="accordion-panel" data-open={isOpen ? 'true' : 'false'}>
                  <div className="accordion-inner">
                    <div className="space-y-4 border-t border-slate-200 px-4 py-4 sm:px-5 dark:border-slate-800">
                      {hw.problems.map((p) => {
                        const ansKey = `${hw.id}-${p.code}`;
                        const quiz = parseInteractiveQuiz(p);
                        const pickedIdx = pickedOptions[ansKey];
                        const hasPicked = typeof pickedIdx === 'number';
                        const isCorrect = quiz ? pickedIdx === quiz.answerIndex : false;
                        const shown = !!revealedAns[ansKey] || (!!quiz && hasPicked);

                        return (
                          <article
                            key={ansKey}
                            id={`prob-${ansKey}`}
                            className={`scroll-mt-24 space-y-3 rounded-xl border p-4 text-xs transition-all ${
                              highlightKey === ansKey
                                ? 'border-indigo-500 bg-indigo-50/70 ring-2 ring-indigo-400/70 dark:bg-indigo-950/40'
                                : 'border-slate-200/80 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/55'
                            }`}
                          >
                            {/* 题头 */}
                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                title="点击将本题链接写入地址栏并居中"
                                onClick={() => {
                                  writePracticeParams({ tab: 'homework', hw: hw.num, q: p.code });
                                  setHighlightKey(ansKey);
                                  document.getElementById(`prob-${ansKey}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                                  window.setTimeout(() => setHighlightKey(''), 1800);
                                }}
                                className="rounded bg-rose-600 px-2 py-0.5 font-mono text-[11px] font-bold text-white transition hover:bg-rose-500"
                              >
                                {p.code}
                              </button>
                              <span className="rounded bg-indigo-100 px-2 py-0.5 text-[10px] font-semibold text-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-300">
                                {p.type}
                              </span>
                              <h3 className="text-xs font-bold text-slate-900 sm:text-sm dark:text-white">
                                {renderInlineCode(p.title)}
                              </h3>
                            </div>

                            {/* 题目区：选择/判断改为交互式点选填空；其他题展示原题全文 */}
                            {quiz ? (
                              <div className="space-y-3 rounded-lg border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900/80">
                                <p className="whitespace-pre-line text-xs font-semibold leading-relaxed text-slate-900 sm:text-sm dark:text-white">
                                  {renderStemWithBlank(
                                    quiz.stem,
                                    hasPicked ? quiz.options[pickedIdx].label : undefined,
                                    isCorrect,
                                  )}
                                </p>

                                {p.promptDiagram && (
                                  <div>{renderDiagram(p.promptDiagram)}</div>
                                )}

                                <div className="grid gap-2 sm:grid-cols-2">
                                  {quiz.options.map((opt, oi) => {
                                    const isPicked = pickedIdx === oi;
                                    const isRight = oi === quiz.answerIndex;
                                    let cls =
                                      'border-slate-200 bg-slate-50 text-slate-700 hover:border-cyan-400 hover:bg-cyan-50/40 dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-200 dark:hover:border-cyan-500';
                                    if (hasPicked || revealedAns[ansKey]) {
                                      if (isRight) {
                                        cls =
                                          'border-emerald-500 bg-emerald-50 font-semibold text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200';
                                      } else if (isPicked) {
                                        cls =
                                          'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200';
                                      }
                                    }
                                    return (
                                      <button
                                        key={opt.label}
                                        type="button"
                                        onClick={() =>
                                          setPickedOptions((prev) => ({ ...prev, [ansKey]: oi }))
                                        }
                                        className={`rounded-xl border px-3 py-2 text-left text-xs leading-relaxed transition ${cls}`}
                                      >
                                        {opt.text}
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            ) : (
                              <div className="rounded-lg border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900/80">
                                <div className="mb-1.5 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                                  原题全文
                                </div>
                                <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-slate-800 sm:text-[13px] dark:text-slate-100">
                                  {p.fullPrompt}
                                </pre>
                                {p.promptDiagram && (
                                  <div className="mt-3">{renderDiagram(p.promptDiagram)}</div>
                                )}
                              </div>
                            )}

                            {/* 解题思路（常显，不剧透答案） */}
                            <div className="rounded-lg border border-amber-200/80 bg-amber-50/60 px-3.5 py-2.5 text-amber-950 dark:border-amber-900/50 dark:bg-amber-950/25 dark:text-amber-200">
                              <div className="mb-1 flex items-center gap-1.5 text-[11px] font-bold text-amber-800 dark:text-amber-300">
                                <Lightbulb className="h-3.5 w-3.5" />
                                解题思路（先自己做一遍再看答案）
                              </div>
                              <ul className="list-disc space-y-1 pl-4 text-xs leading-relaxed">
                                {p.hints.map((h) => (
                                  <li key={h}>{renderInlineCode(h)}</li>
                                ))}
                              </ul>
                            </div>

                            {/* 展开/收起按钮（若选择/判断还没作答，也允许直接点开看解析） */}
                            {!(quiz && hasPicked) && (
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => toggleAns(ansKey)}
                                  aria-expanded={shown}
                                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                                    shown
                                      ? 'bg-slate-200 text-slate-800 hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                                      : 'bg-emerald-600 text-white shadow-xs hover:bg-emerald-700'
                                  }`}
                                >
                                  {shown ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                                  {shown ? '收起参考答案' : '查看参考答案与解析'}
                                </button>
                              </div>
                            )}

                            {/* 参考答案与解析区 */}
                            <div className="accordion-panel" data-open={shown ? 'true' : 'false'}>
                              <div className="accordion-inner">
                                <div
                                  className={`space-y-2.5 rounded-xl border p-3.5 ${
                                    quiz && hasPicked && !isCorrect
                                      ? 'border-rose-300/80 bg-rose-50/45 dark:border-rose-900/50 dark:bg-rose-950/25'
                                      : 'border-emerald-200/80 bg-emerald-50/40 dark:border-emerald-900/50 dark:bg-emerald-950/20'
                                  }`}
                                >
                                  {quiz && hasPicked ? (
                                    <div
                                      className={`text-xs font-bold ${
                                        isCorrect
                                          ? 'text-emerald-700 dark:text-emerald-300'
                                          : 'text-rose-700 dark:text-rose-300'
                                      }`}
                                    >
                                      {isCorrect
                                        ? `✅ 回答正确！答案：${p.answer}`
                                        : `❌ 选错了，你选了 ${quiz.options[pickedIdx].label}；正确答案：${p.answer}`}
                                    </div>
                                  ) : (
                                    <div className="whitespace-pre-line leading-relaxed text-slate-800 dark:text-slate-200">
                                      <span className="font-bold text-emerald-700 dark:text-emerald-400">
                                        参考答案：
                                      </span>
                                      {renderInlineCode(p.answer)}
                                    </div>
                                  )}

                                  {p.explain && (
                                    <p className="whitespace-pre-line leading-relaxed text-slate-700 dark:text-slate-300">
                                      <strong>解析：</strong>
                                      {renderInlineCode(p.explain)}
                                    </p>
                                  )}

                                  {p.table && (
                                    <div className="space-y-1.5">
                                      {p.table.caption && (
                                        <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-200">
                                          {renderInlineCode(p.table.caption)}
                                        </p>
                                      )}
                                      <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
                                        <table className="w-full min-w-[460px] border-collapse text-left text-[11px]">
                                          <thead className="bg-slate-100 text-slate-700 dark:bg-slate-800/80 dark:text-slate-200">
                                            <tr>
                                              {p.table.headers.map((h) => (
                                                <th key={h} className="border-b border-slate-200 px-2.5 py-1.5 font-semibold dark:border-slate-700">
                                                  {h}
                                                </th>
                                              ))}
                                            </tr>
                                          </thead>
                                          <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-800 dark:bg-slate-950/40">
                                            {p.table.rows.map((row, ri) => (
                                              <tr key={ri}>
                                                {row.map((cell, ci) => (
                                                  <td key={ci} className="align-top whitespace-pre-line px-2.5 py-2 leading-relaxed text-slate-700 dark:text-slate-300">
                                                    {renderInlineCode(cell)}
                                                  </td>
                                                ))}
                                              </tr>
                                            ))}
                                          </tbody>
                                        </table>
                                      </div>
                                    </div>
                                  )}

                                  {p.codeBlock && (
                                    <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-900 text-slate-100 dark:border-slate-700">
                                      <div className="flex items-center gap-1.5 border-b border-slate-700/80 bg-slate-800/80 px-3 py-1.5 text-[10px] font-medium text-slate-300">
                                        <Code2 className="h-3 w-3 text-emerald-400" />
                                        {renderInlineCode(p.codeBlock.caption)}
                                      </div>
                                      <pre className="overflow-x-auto px-3 py-2.5 text-[11px] leading-relaxed text-emerald-100">
                                        <code>{p.codeBlock.code}</code>
                                      </pre>
                                    </div>
                                  )}

                                  {p.pitfall && (
                                    <div className="flex items-start gap-2 rounded-lg bg-rose-50/70 px-3 py-2 text-[11px] text-rose-900 dark:bg-rose-950/30 dark:text-rose-200">
                                      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600 dark:text-rose-400" />
                                      <span><strong>易错提醒：</strong>{renderInlineCode(p.pitfall)}</span>
                                    </div>
                                  )}

                                  {p.answerPrepDiagram && renderDiagram(p.answerPrepDiagram)}
                                  {p.answerDiagram && renderDiagram(p.answerDiagram)}
                                </div>
                              </div>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      )}

      {/* TAB 2: 4 次实验 */}
      {tab === 'labs' && (
        <div className="space-y-4">
          {filteredLabs.map((lab) => {
            const isOpen = !!openLab[lab.id] || !!query.trim();
            return (
              <section
                key={lab.id}
                id={`sec-${lab.id}`}
                data-toc-title={lab.title}
                className="overflow-hidden rounded-2xl border border-cyan-200/90 bg-white shadow-sm dark:border-cyan-900/60 dark:bg-slate-900/75"
              >
                <button
                  type="button"
                  onClick={() => setOpenLab((p) => ({ ...p, [lab.id]: !p[lab.id] }))}
                  aria-expanded={isOpen}
                  className="flex w-full items-start justify-between gap-3 px-4 py-4 text-left transition hover:bg-cyan-50/50 sm:px-5 dark:hover:bg-cyan-950/25"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-[11px]">
                      <span className="rounded bg-cyan-600 px-2 py-0.5 font-mono font-bold text-white">
                        LAB {lab.num}
                      </span>
                      <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        {lab.envAndTools}
                      </span>
                      <span className="font-mono text-slate-400">截止 {lab.deadline}</span>
                    </div>
                    <h2 className="text-sm font-bold text-slate-900 sm:text-base dark:text-white">
                      {lab.title}
                    </h2>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {renderInlineCode(lab.bigPicture)}
                    </div>
                  </div>
                  <ChevronDown
                    className={`mt-1 h-5 w-5 shrink-0 text-cyan-600 transition-transform duration-200 dark:text-cyan-400 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <div className="accordion-panel" data-open={isOpen ? 'true' : 'false'}>
                  <div className="accordion-inner">
                    <div className="space-y-4 border-t border-cyan-200/70 px-4 py-4 sm:px-5 dark:border-cyan-900/50">
                      {/* 实验要求原文（常显） */}
                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/70">
                        <div className="mb-1.5 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                          实验要求原文
                        </div>
                        <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                          {lab.rawRequirement}
                        </pre>
                      </div>

                      <div className="flex flex-wrap gap-1.5 text-[10px]">
                        <span className="font-bold text-slate-500 dark:text-slate-400">涉及真实源码：</span>
                        {lab.realFiles.map((f) => (
                          <code
                            key={f}
                            className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-cyan-800 dark:bg-slate-800 dark:text-cyan-300"
                          >
                            {f}
                          </code>
                        ))}
                      </div>

                      <div className="space-y-3">
                        {lab.steps.map((s, si) => {
                          const codeKey = `${lab.id}-s${si}`;
                          const codeShown = !!revealedCode[codeKey];
                          return (
                            <article
                              key={s.title}
                              className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs dark:border-slate-800 dark:bg-slate-950/60"
                            >
                              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                                {renderInlineCode(s.title)}
                              </h3>

                              {/* 编码思路（常显） */}
                              <div className="rounded-lg border border-amber-200/80 bg-amber-50/60 px-3 py-2 text-amber-950 dark:border-amber-900/50 dark:bg-amber-950/25 dark:text-amber-200">
                                <div className="mb-1 flex items-center gap-1.5 text-[11px] font-bold text-amber-800 dark:text-amber-300">
                                  <Lightbulb className="h-3.5 w-3.5" />
                                  编码思路（先自己搭结构，不要直接抄答案）
                                </div>
                                <p className="leading-relaxed">{renderInlineCode(s.approach)}</p>
                              </div>

                              {/* 文件与行号指引（常显） */}
                              {s.fileGuides && (
                                <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
                                  <table className="w-full min-w-[460px] border-collapse text-left text-[11px]">
                                    <thead className="bg-slate-100 text-slate-700 dark:bg-slate-800/80 dark:text-slate-200">
                                      <tr>
                                        <th className="border-b border-slate-200 px-2.5 py-1.5 font-semibold dark:border-slate-700">
                                          <FileCode2 className="mr-1 inline h-3 w-3 text-cyan-600 dark:text-cyan-400" />
                                          文件
                                        </th>
                                        <th className="border-b border-slate-200 px-2.5 py-1.5 font-semibold dark:border-slate-700">行号区间</th>
                                        <th className="border-b border-slate-200 px-2.5 py-1.5 font-semibold dark:border-slate-700">这里要写什么</th>
                                      </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-800 dark:bg-slate-950/40">
                                      {s.fileGuides.map((g) => (
                                        <tr key={`${g.file}-${g.lines}`}>
                                          <td className="whitespace-nowrap px-2.5 py-1.5 font-mono font-semibold text-cyan-700 dark:text-cyan-300">
                                            {g.file}
                                          </td>
                                          <td className="whitespace-nowrap px-2.5 py-1.5 font-mono text-slate-500 dark:text-slate-400">
                                            {g.lines}
                                          </td>
                                          <td className="px-2.5 py-1.5 leading-relaxed text-slate-700 dark:text-slate-300">
                                            {renderInlineCode(g.todo)}
                                          </td>
                                        </tr>
                                      ))}
                                    </tbody>
                                  </table>
                                </div>
                              )}

                              {/* 伪代码/骨架提示（常显） */}
                              {s.pseudoCode && (
                                <div className="overflow-hidden rounded-lg border border-indigo-200 bg-slate-900 text-slate-100 dark:border-indigo-900/70">
                                  <div className="flex items-center gap-1.5 border-b border-slate-700/80 bg-indigo-950/80 px-3 py-1.5 text-[10px] font-medium text-indigo-200">
                                    <Code2 className="h-3 w-3 text-indigo-300" />
                                    {renderInlineCode(s.pseudoCode.caption)}
                                  </div>
                                  <pre className="overflow-x-auto px-3 py-2.5 text-[11px] leading-relaxed text-indigo-100">
                                    <code>{s.pseudoCode.code}</code>
                                  </pre>
                                </div>
                              )}

                              <div className="rounded-lg bg-cyan-50/70 px-3 py-1.5 text-[11px] font-medium text-cyan-950 dark:bg-cyan-950/35 dark:text-cyan-200">
                                <strong>考场连接：</strong>
                                {renderInlineCode(s.examLink)}
                              </div>

                              <ul className="list-disc space-y-1 pl-4 text-slate-700 dark:text-slate-300">
                                {s.keyPoints.map((kp) => (
                                  <li key={kp}>{renderInlineCode(kp)}</li>
                                ))}
                              </ul>

                              {/* 完整参考代码（默认隐藏，点击展开） */}
                              {s.referenceCode && (
                                <div className="space-y-2 pt-1">
                                  <button
                                    type="button"
                                    onClick={() => toggleCode(codeKey)}
                                    aria-expanded={codeShown}
                                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                                      codeShown
                                        ? 'bg-slate-200 text-slate-800 hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                                        : 'bg-cyan-600 text-white shadow-xs hover:bg-cyan-700'
                                    }`}
                                  >
                                    {codeShown ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                                    {codeShown ? '收起参考代码' : '查看参考代码'}
                                  </button>

                                  <div className="accordion-panel" data-open={codeShown ? 'true' : 'false'}>
                                    <div className="accordion-inner">
                                      <div className="overflow-hidden rounded-lg border border-cyan-300/70 bg-slate-900 text-slate-100 dark:border-cyan-800">
                                        <div className="flex items-center gap-1.5 border-b border-slate-700/80 bg-slate-800/80 px-3 py-1.5 text-[10px] font-medium text-cyan-200">
                                          <Code2 className="h-3 w-3 text-cyan-400" />
                                          {renderInlineCode(s.referenceCode.caption)}
                                        </div>
                                        <pre className="overflow-x-auto px-3 py-2.5 text-[11px] leading-relaxed text-cyan-100">
                                          <code>{s.referenceCode.code}</code>
                                        </pre>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </article>
                          );
                        })}
                      </div>

                      <div className="flex items-start gap-2 rounded-xl border border-rose-200/80 bg-rose-50/60 px-3.5 py-2.5 text-xs text-rose-900 dark:border-rose-900/50 dark:bg-rose-950/25 dark:text-rose-200">
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                        <span><strong>实验踩坑提醒：</strong>{renderInlineCode(lab.pitfall)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
};

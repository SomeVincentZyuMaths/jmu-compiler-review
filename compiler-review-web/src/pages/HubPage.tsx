import React from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  BookOpenCheck,
  CalendarClock,
  CheckCircle2,
  Circle,
  FileCode2,
  FolderArchive,
  HelpCircle,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { ALL_EXAM_POINTS, CHAPTERS, type AppRoute } from '../data/chapters';
import { QUIZZES } from '../data/quizzes';
import type { MasteryStatus } from '../hooks/useProgress';
import type { QuizRecord } from '../hooks/useQuizStore';

interface HubPageProps {
  onNavigate: (r: AppRoute) => void;
  getStatus: (id: string) => MasteryStatus;
  cycleStatus: (id: string) => void;
  resetAll: () => void;
  quizRecords: Record<string, QuizRecord>;
  resetAllQuizzes: () => void;
}

export const HubPage: React.FC<HubPageProps> = ({
  onNavigate,
  getStatus,
  cycleStatus,
  resetAll,
  quizRecords,
  resetAllQuizzes,
}) => {
  const doneCnt = ALL_EXAM_POINTS.filter((p) => getStatus(p.id) === 'done').length;
  const fuzzyCnt = ALL_EXAM_POINTS.filter((p) => getStatus(p.id) === 'fuzzy').length;
  const pct = Math.round((doneCnt / ALL_EXAM_POINTS.length) * 100);
  const quizDone = QUIZZES.filter((q) => typeof quizRecords[q.id]?.correct === 'boolean').length;
  const quizOk = QUIZZES.filter((q) => quizRecords[q.id]?.correct === true).length;
  const quizWrong = QUIZZES.filter((q) => quizRecords[q.id]?.flaggedWrong).length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Hero 考情冲刺卡 */}
      <section className="rounded-3xl border border-cyan-200/80 bg-gradient-to-br from-white via-cyan-50/60 to-indigo-50/70 p-7 shadow-sm sm:p-9 dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/50">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3 py-1 text-xs font-bold text-rose-700 dark:bg-rose-950/70 dark:text-rose-300">
            <CalendarClock className="h-3.5 w-3.5" />
            闭卷笔试 · 2026-12-31（周四）14:30 - 16:30
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-cyan-100 px-3 py-1 text-xs font-semibold text-cyan-800 dark:bg-cyan-950/70 dark:text-cyan-300">
            <Sparkles className="h-3.5 w-3.5" />
            范围：8 章课件例题 + 8 次作业
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
          编译原理{' '}
          <span className="bg-gradient-to-r from-cyan-600 to-indigo-600 bg-clip-text text-transparent dark:from-cyan-400 dark:to-indigo-400">
            期末互动冲刺站
          </span>
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          试卷题型：<strong>选择 20×2=40 分</strong> + <strong>判断 10×1=10 分</strong> + <strong>简答 20 分</strong> + <strong>综合 30 分</strong>。
          内置 <strong>LL(1) / SLR(1) 双栈模拟器</strong>、<strong>逆波兰式栈演算器</strong>、<strong>基本块 CFG</strong>、<strong>80x86 寄存器追踪</strong>与全部 <strong>9 道官方试卷样题全解</strong>！
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate('samples')}
            className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-rose-700"
          >
            <Award className="h-4 w-4" />
            直达 9 道官方试卷样题全解
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('ch03')}
            className="inline-flex items-center gap-2 rounded-xl bg-cyan-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-cyan-700"
          >
            <FileCode2 className="h-4 w-4" />
            先攻第 3 章（LL(1) / SLR(1) 王牌章）
          </button>
          <button
            type="button"
            onClick={() => onNavigate('ch01')}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
          >
            从第 1 章顺序刷
          </button>
          <button
            type="button"
            onClick={() => onNavigate('practice')}
            className="inline-flex items-center gap-2 rounded-xl border border-indigo-300 bg-indigo-50/70 px-5 py-2.5 text-sm font-semibold text-indigo-800 transition hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-200 dark:hover:bg-indigo-900/60"
          >
            <BookOpenCheck className="h-4 w-4" />
            8 次作业 + 4 次实验精讲
          </button>
          <button
            type="button"
            onClick={() => onNavigate('resources')}
            className="inline-flex items-center gap-2 rounded-xl border border-teal-300 bg-teal-50/70 px-5 py-2.5 text-sm font-semibold text-teal-800 transition hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/50 dark:text-teal-200 dark:hover:bg-teal-900/60"
          >
            <FolderArchive className="h-4 w-4" />
            资料与归档索引 (60)
          </button>
        </div>

        {/* 统计仪表盘 */}
        <div className="mt-7 grid gap-3 sm:grid-cols-4">
          <div className="rounded-2xl border border-white/80 bg-white/85 p-4 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="text-[11px] text-slate-500">考纲掌握进度</div>
            <div className="mt-1 font-mono text-2xl font-bold text-cyan-600 dark:text-cyan-400">
              {doneCnt}/{ALL_EXAM_POINTS.length} ({pct}%)
            </div>
            <div className="mt-0.5 text-[11px] text-slate-500">模糊 {fuzzyCnt} 点</div>
          </div>
          <div className="rounded-2xl border border-white/80 bg-white/85 p-4 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="text-[11px] text-slate-500">客观题自测（作业精选）</div>
            <div className="mt-1 font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">
              {quizDone}/{QUIZZES.length}
            </div>
            <div className="mt-0.5 text-[11px] text-slate-500">答对 {quizOk} 题</div>
          </div>
          <div className="rounded-2xl border border-white/80 bg-white/85 p-4 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="text-[11px] text-slate-500">待消灭错题</div>
            <div className="mt-1 font-mono text-2xl font-bold text-rose-600 dark:text-rose-400">
              {quizWrong}
            </div>
            <div className="mt-0.5 text-[11px] text-slate-500">答对后自动移出错题本</div>
          </div>
          <div className="rounded-2xl border border-white/80 bg-white/85 p-4 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="text-[11px] text-slate-500">考前头号约定提醒</div>
            <div className="mt-1 text-xs font-bold text-amber-700 dark:text-amber-300">
              单目负号记作 <code>@</code>！
            </div>
            <div className="mt-0.5 text-[10px] text-slate-500">逆波兰 <code>c@</code> · 四元式 <code>(@,c,,T1)</code></div>
          </div>
        </div>
      </section>

      {/* 8 章索引 */}
      <section className="mt-10">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">8 章全覆盖冲刺索引</h2>
          <button
            type="button"
            onClick={() => {
              if (window.confirm('确认清空编译原理所有打卡与刷题记录吗？')) {
                resetAll();
                resetAllQuizzes();
              }
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
          >
            <RotateCcw className="h-3 w-3" />
            重置进度
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {CHAPTERS.map((ch) => {
            const done = ch.examPoints.filter((p) => getStatus(p.id) === 'done').length;
            const total = ch.examPoints.length;
            const chPct = Math.round((done / total) * 100);
            const isStar = ch.shortTitle.includes('★');
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => onNavigate(ch.id)}
                className={`group flex flex-col rounded-2xl border p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
                  isStar
                    ? 'border-cyan-300/90 bg-white dark:border-cyan-800/80 dark:bg-slate-900/85'
                    : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/70'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-1">
                  <span className="rounded bg-cyan-100 px-2 py-0.5 font-mono text-[10px] font-bold text-cyan-800 dark:bg-cyan-950 dark:text-cyan-300">
                    {ch.code}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">
                    {done}/{total}
                  </span>
                </div>
                <h3 className="mt-2.5 text-sm font-bold text-slate-900 dark:text-white">
                  {ch.shortTitle}
                </h3>
                <p className="mt-1 flex-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                  {ch.summary}
                </p>
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500"
                    style={{ width: `${chPct}%` }}
                  />
                </div>
                <div className="mt-2 text-[10px] font-medium text-amber-700 dark:text-amber-300">
                  {ch.weight}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 全量考点打卡 */}
      <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
          <BookOpen className="h-5 w-5 text-cyan-600" />
          全量 32 条核心考点实时打卡
        </h2>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {ALL_EXAM_POINTS.map((pt) => {
            const st = getStatus(pt.id);
            return (
              <div
                key={pt.id}
                className="flex items-start gap-2 rounded-xl border border-slate-100 bg-slate-50/70 p-3 transition hover:border-cyan-300 dark:border-slate-800 dark:bg-slate-950/60"
              >
                <button type="button" onClick={() => cycleStatus(pt.id)} className="mt-0.5 shrink-0">
                  {st === 'done' ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  ) : st === 'fuzzy' ? (
                    <HelpCircle className="h-4 w-4 text-amber-500" />
                  ) : (
                    <Circle className="h-4 w-4 text-slate-400" />
                  )}
                </button>
                <div onClick={() => cycleStatus(pt.id)} className="min-w-0 flex-1 cursor-pointer text-xs">
                  <span className="mr-1.5 font-mono text-[10px] font-bold text-cyan-600 dark:text-cyan-400">
                    {pt.chapter.code}
                  </span>
                  <span className={st === 'done' ? 'text-slate-400 line-through' : 'text-slate-800 dark:text-slate-200'}>
                    {pt.label}
                  </span>
                  <div className="mt-0.5 font-mono text-[10px] text-slate-400">{pt.source}</div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(pt.chapter.id)}
                  className="shrink-0 rounded p-1 text-slate-400 hover:text-cyan-600"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

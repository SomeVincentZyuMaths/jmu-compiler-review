import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  HelpCircle,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import { CHAPTERS, type AppRoute, type ChapterMeta } from '../data/chapters';
import { GLOSSARY } from '../data/glossary';
import { QUIZZES } from '../data/quizzes';
import type { MasteryStatus } from '../hooks/useProgress';
import type { QuizRecord } from '../hooks/useQuizStore';
import { ChapterLab } from '../components/labs/CompilerLabs';
import { IndustryPanel } from '../components/IndustryPanel';
import { QaDeepDiveList } from '../components/QaDeepDiveList';
import { QA_DEEP_DIVES } from '../data/deepDives';

interface ChapterViewProps {
  chapter: ChapterMeta;
  onNavigate: (r: AppRoute) => void;
  recallMode: boolean;
  getStatus: (id: string) => MasteryStatus;
  cycleStatus: (id: string) => void;
  quizRecords: Record<string, QuizRecord>;
  onSubmitQuiz: (qid: string, selected: number, isCorrect: boolean) => void;
}

export const ChapterView: React.FC<ChapterViewProps> = ({
  chapter,
  onNavigate,
  recallMode,
  getStatus,
  cycleStatus,
  quizRecords,
  onSubmitQuiz,
}) => {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  useEffect(() => {
    if (!recallMode) setRevealed({});
  }, [recallMode]);

  const idx = CHAPTERS.findIndex((c) => c.id === chapter.id);
  const prev = idx > 0 ? CHAPTERS[idx - 1] : null;
  const next = idx < CHAPTERS.length - 1 ? CHAPTERS[idx + 1] : null;
  const terms = GLOSSARY[chapter.id] ?? [];
  const chQuizzes = QUIZZES.filter((q) => q.chapterId === chapter.id);
  const doneCnt = chapter.examPoints.filter((p) => getStatus(p.id) === 'done').length;

  const toggleRev = (k: string) => {
    if (!recallMode) return;
    setRevealed((p) => ({ ...p, [k]: !p[k] }));
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6">
      {/* 头部 */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <button
            type="button"
            onClick={() => onNavigate('hub')}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            返回总览
          </button>
          <span className="rounded-md bg-amber-100 px-2 py-0.5 font-semibold text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
            {chapter.weight}
          </span>
        </div>

        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
          {chapter.code} · {chapter.title}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">{chapter.summary}</p>

        {/* 快捷锚点 */}
        <div className="flex flex-wrap gap-2 text-xs">
          {[
            ['sec-core', '01 核心概念'],
            ['sec-lab', '02 互动实验室'],
            ['sec-quiz', `03 随堂自测 (${chQuizzes.length})`],
            ['sec-glossary', `04 缩写词典 (${terms.length})`],
            ['sec-industry', '05 真实工业'],
            ['sec-qa', `06 作业简答 (${chapter.qaList.length})`],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => scrollTo(id)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 font-semibold text-slate-700 transition hover:border-cyan-400 hover:text-cyan-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-cyan-600"
            >
              {label}
            </button>
          ))}
        </div>

        {/* 生活比喻 */}
        <div className="rounded-2xl border border-amber-200/80 bg-amber-50/60 p-4 text-xs leading-relaxed text-amber-950 sm:text-sm dark:border-amber-900/50 dark:bg-amber-950/25 dark:text-amber-200">
          <div className="mb-1 flex items-center gap-1.5 font-bold text-amber-800 dark:text-amber-300">
            <Lightbulb className="h-4 w-4" />
            纯小白一句话直觉
          </div>
          {chapter.analogy}
        </div>

        {/* 考点打卡条 */}
        <div className="rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900/60">
          <div className="mb-2 text-xs font-bold text-slate-700 dark:text-slate-200">
            本章考纲打卡（已掌握 {doneCnt}/{chapter.examPoints.length}）
          </div>
          <div className="grid gap-1.5 sm:grid-cols-2">
            {chapter.examPoints.map((pt) => {
              const st = getStatus(pt.id);
              return (
                <button
                  key={pt.id}
                  type="button"
                  onClick={() => cycleStatus(pt.id)}
                  className="flex items-start gap-2 rounded-lg bg-slate-50 p-2 text-left text-xs transition hover:bg-cyan-50/60 dark:bg-slate-950/60 dark:hover:bg-slate-800/70"
                >
                  {st === 'done' ? (
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                  ) : st === 'fuzzy' ? (
                    <HelpCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
                  ) : (
                    <Circle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                  )}
                  <div>
                    <div className={st === 'done' ? 'text-slate-400 line-through' : 'text-slate-800 dark:text-slate-200'}>
                      {pt.label}
                    </div>
                    <div className="font-mono text-[10px] text-slate-400">{pt.source}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 01 核心概念（教材口径 + 小白直觉 + 一句话） */}
      <section id="sec-core" className="scroll-mt-20 space-y-4">
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
          <span className="rounded bg-cyan-600 px-2 py-0.5 font-mono text-xs text-white">01</span>
          核心概念
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {chapter.concepts.map((c) => (
            <div key={c.title} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">{c.title}</h3>
              <p
                onClick={() => toggleRev(c.title)}
                className={`mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-300 ${recallMode ? 'recall-mask' : ''}`}
                data-revealed={revealed[c.title] ? 'true' : 'false'}
              >
                {c.exam}
              </p>
              <div className="mt-2 rounded-lg bg-amber-50/70 px-2.5 py-1.5 text-[11px] leading-relaxed text-amber-950 dark:bg-amber-950/25 dark:text-amber-200">
                <strong>小白直觉：</strong>{c.novice}
              </div>
              <div className="mt-2 rounded-lg bg-cyan-50/70 px-2.5 py-1.5 text-[11px] font-medium text-cyan-900 dark:bg-cyan-950/40 dark:text-cyan-200">
                <Sparkles className="mr-1 inline h-3 w-3" />
                一句话：{c.oneLiner}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 02 专属真动手交互实验室 */}
      <section id="sec-lab" className="scroll-mt-20 space-y-3">
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
          <span className="rounded bg-indigo-600 px-2 py-0.5 font-mono text-xs text-white">02</span>
          本章专属交互实验室
        </h2>
        <ChapterLab chapterId={chapter.id} />
      </section>

      {/* 03 随堂自测（作业选择 + 判断） */}
      <section id="sec-quiz" className="scroll-mt-20 space-y-3">
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
          <span className="rounded bg-emerald-600 px-2 py-0.5 font-mono text-xs text-white">03</span>
          随堂刷题（源自 8 次作业选择/判断真题）
        </h2>
        <div className="space-y-3">
          {chQuizzes.map((q, qi) => {
            const rec = quizRecords[q.id];
            const answered = typeof rec?.selected === 'number';
            return (
              <div key={q.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="rounded bg-slate-100 px-2 py-0.5 font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {q.type === 'judge' ? '判断题' : '单选题'} #{qi + 1} · {q.source}
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">{q.question}</p>
                <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                  {q.options.map((opt, oi) => {
                    const isPicked = rec?.selected === oi;
                    const isRight = oi === q.answer;
                    let cls = 'border-slate-200 bg-slate-50 text-slate-700 hover:border-cyan-400 dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-200';
                    if (answered) {
                      if (isRight) cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold dark:bg-emerald-950/50 dark:text-emerald-200';
                      else if (isPicked) cls = 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200';
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => onSubmitQuiz(q.id, oi, oi === q.answer)}
                        className={`rounded-xl border px-3 py-2 text-left text-xs transition ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {answered && (
                  <div className={`mt-2.5 rounded-xl px-3 py-2 text-xs leading-relaxed ${rec?.correct ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/35 dark:text-emerald-200' : 'bg-rose-50 text-rose-900 dark:bg-rose-950/35 dark:text-rose-200'}`}>
                    <strong>{rec?.correct ? '✅ 回答正确！' : '❌ 选错了，解析：'}</strong>
                    {q.explain}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 04 专有名词与缩写词典 */}
      <section id="sec-glossary" className="scroll-mt-20 space-y-3">
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
          <BookOpen className="h-5 w-5 text-violet-600" />
          本章专有名词与英文缩写拆解
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {terms.map((t) => (
            <div key={t.term} className="rounded-xl border border-slate-200 bg-white p-3.5 text-xs dark:border-slate-800 dark:bg-slate-900/70">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-mono text-sm font-bold text-cyan-700 dark:text-cyan-300">{t.term}</span>
                <span
                  onClick={() => toggleRev(`g-${t.term}`)}
                  className={`font-semibold text-slate-800 dark:text-slate-100 ${recallMode ? 'recall-mask' : ''}`}
                  data-revealed={revealed[`g-${t.term}`] ? 'true' : 'false'}
                >
                  {t.zhMeaning}
                </span>
              </div>
              <div className="mt-0.5 font-mono text-[10px] text-slate-500">{t.fullEn}</div>
              {t.breakdown && <div className="mt-1.5 rounded bg-indigo-50/80 px-2 py-1 text-[11px] text-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-200"><strong>拆解：</strong>{t.breakdown}</div>}
              {t.example && <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-300"><strong>例子：</strong>{t.example}</div>}
              {t.tip && <div className="mt-1 text-[11px] text-amber-700 dark:text-amber-300"><strong>避坑：</strong>{t.tip}</div>}
            </div>
          ))}
        </div>
      </section>

      {/* 05 真实工业界对照（默认折叠） */}
      <IndustryPanel chapterId={chapter.id} />

      {/* 06 作业简答逐题解答 */}
      <section id="sec-qa" className="scroll-mt-20 space-y-4">
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
          <span className="rounded bg-rose-600 px-2 py-0.5 font-mono text-xs text-white">06</span>
          作业简答 &amp; 原题逐条解答
        </h2>
        {chapter.qaList.map((qa, i) => (
          <article key={qa.id} className="space-y-2.5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/75">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-rose-600 px-2 py-0.5 font-mono text-xs font-bold text-white">Q{i + 1}</span>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">{qa.title}</h3>
              <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-500 dark:bg-slate-800 dark:text-slate-400">{qa.source}</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {qa.keywords.map((kw) => (
                <span key={kw} className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-medium text-amber-900 dark:bg-amber-950/60 dark:text-amber-200">{kw}</span>
              ))}
            </div>
            <div className="rounded-xl bg-amber-50/70 px-3 py-2 text-xs text-amber-950 dark:bg-amber-950/25 dark:text-amber-200">
              <strong>小白直觉：</strong>{qa.novice}
            </div>
            <div className="rounded-xl bg-cyan-50/70 px-3 py-2 text-xs font-medium text-cyan-950 dark:bg-cyan-950/30 dark:text-cyan-200">
              <Sparkles className="mr-1 inline h-3 w-3" />
              一句话：{qa.oneLiner}
            </div>
            <div
              onClick={() => toggleRev(qa.id)}
              className={`whitespace-pre-line rounded-xl bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700 sm:text-sm dark:bg-slate-950/60 dark:text-slate-300 ${recallMode ? 'recall-mask' : ''}`}
              data-revealed={revealed[qa.id] ? 'true' : 'false'}
            >
              {qa.answer}
            </div>
            {qa.pitfall && (
              <div className="flex items-start gap-2 rounded-xl bg-rose-50/70 px-3 py-2 text-xs text-rose-900 dark:bg-rose-950/30 dark:text-rose-200">
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600" />
                <span><strong>避坑：</strong>{qa.pitfall}</span>
              </div>
            )}
            {QA_DEEP_DIVES[qa.id] && <QaDeepDiveList items={QA_DEEP_DIVES[qa.id]} />}
          </article>
        ))}

        {/* 1 分钟速背 */}
        <div className="rounded-2xl border border-amber-300/80 bg-amber-50/50 p-5 dark:border-amber-900/60 dark:bg-amber-950/20">
          <h3 className="text-sm font-bold text-amber-900 dark:text-amber-200">
            {chapter.code} 考前 1 分钟速背清单
          </h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {chapter.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 上/下章跳转 */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs dark:border-slate-800 dark:bg-slate-900/70">
        {prev ? (
          <button type="button" onClick={() => onNavigate(prev.id)} className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 font-medium dark:border-slate-700">
            <ArrowLeft className="h-3.5 w-3.5" /> 上一章：{prev.code} · {prev.shortTitle}
          </button>
        ) : <span />}
        {next ? (
          <button type="button" onClick={() => onNavigate(next.id)} className="inline-flex items-center gap-1 rounded-lg bg-cyan-600 px-3.5 py-1.5 font-semibold text-white hover:bg-cyan-700">
            下一章：{next.code} · {next.shortTitle} <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button type="button" onClick={() => onNavigate('samples')} className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-3.5 py-1.5 font-semibold text-white hover:bg-rose-700">
            去刷全部 9 道官方试卷样题 <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
};

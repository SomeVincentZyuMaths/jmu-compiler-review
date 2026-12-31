import { useEffect, useState } from 'react';
import {
  Award,
  BookOpenCheck,
  Code2,
  Eye,
  EyeOff,
  FolderArchive,
  Home,
  Menu,
  Monitor,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import { CHAPTERS, type AppRoute } from './data/chapters';
import { useTheme } from './hooks/useTheme';
import { useProgress } from './hooks/useProgress';
import { useQuizStore } from './hooks/useQuizStore';
import { OnThisPageDropdown } from './components/OnThisPageDropdown';
import { HubPage } from './pages/HubPage';
import { SampleExamPage } from './pages/SampleExamPage';
import { PracticePage } from './pages/PracticePage';
import { ResourcesPage } from './pages/ResourcesPage';
import { ChapterView } from './pages/ChapterView';

const VALID_ROUTES: AppRoute[] = [
  'hub', 'samples', 'practice', 'resources', 'ch01', 'ch02', 'ch03', 'ch04', 'ch05', 'ch06', 'ch07', 'ch08',
];

function parseHash(): AppRoute {
  const raw = window.location.hash.replace(/^#\/?/, '').split('?')[0].trim() as AppRoute;
  return VALID_ROUTES.includes(raw) ? raw : 'hub';
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => parseHash());
  const [recallMode, setRecallMode] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { mode: themeMode, setMode: setThemeMode } = useTheme();
  const { getStatus, cycleStatus, resetAll } = useProgress();
  const { records: quizRecords, submitAnswer, resetAllQuizzes } = useQuizStore();

  useEffect(() => {
    const onHash = () => setRoute(parseHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigate = (r: AppRoute) => {
    window.location.hash = r === 'hub' ? '#/' : `#/${r}`;
    setRoute(r);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeChapter = CHAPTERS.find((c) => c.id === route);

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-slate-200 px-3 py-3 lg:hidden dark:border-slate-800">
        <span className="text-sm font-bold">目录</span>
        <button type="button" onClick={() => setMobileOpen(false)}>
          <X className="h-4 w-4" />
        </button>
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto p-3 text-xs">
        <button
          type="button"
          onClick={() => navigate('hub')}
          className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 font-semibold transition ${route === 'hub' ? 'bg-cyan-50 text-cyan-800 dark:bg-cyan-950/60 dark:text-cyan-300' : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'}`}
        >
          <Home className="h-3.5 w-3.5" /> 复习总览 &amp; 考情
        </button>
        <button
          type="button"
          onClick={() => navigate('samples')}
          className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 font-semibold transition ${route === 'samples' ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300' : 'text-rose-600 hover:bg-rose-50/70 dark:text-rose-400 dark:hover:bg-rose-950/40'}`}
        >
          <Award className="h-3.5 w-3.5" /> 9 道官方样题全解
        </button>
        <button
          type="button"
          onClick={() => navigate('practice')}
          className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 font-semibold transition ${route === 'practice' ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300' : 'text-indigo-700 hover:bg-indigo-50/70 dark:text-indigo-400 dark:hover:bg-indigo-950/40'}`}
        >
          <span className="inline-flex items-center gap-2">
            <BookOpenCheck className="h-3.5 w-3.5" /> 作业与实验精讲
          </span>
          <span className="font-mono text-[10px] opacity-75">8+4</span>
        </button>
        <button
          type="button"
          onClick={() => navigate('resources')}
          className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 font-semibold transition ${route === 'resources' ? 'bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300' : 'text-teal-700 hover:bg-teal-50/70 dark:text-teal-400 dark:hover:bg-teal-950/40'}`}
        >
          <span className="inline-flex items-center gap-2">
            <FolderArchive className="h-3.5 w-3.5" /> 课程资料索引
          </span>
          <span className="font-mono text-[10px] opacity-75">60</span>
        </button>

        <div className="px-3 pt-3 pb-1 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
          全部 8 章课件与作业
        </div>
        {CHAPTERS.map((ch) => {
          const done = ch.examPoints.filter((p) => getStatus(p.id) === 'done').length;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => navigate(ch.id)}
              className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left transition ${route === ch.id ? 'bg-cyan-100/80 text-cyan-900 dark:bg-cyan-950/70 dark:text-cyan-200' : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'}`}
            >
              <div className="min-w-0">
                <div className="font-mono text-[10px] text-slate-400">{ch.code}</div>
                <div className="truncate font-medium">{ch.shortTitle}</div>
              </div>
              <span className="font-mono text-[10px] text-slate-400">{done}/{ch.examPoints.length}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* 顶栏 */}
      <header className="sticky top-0 z-40 flex h-14 items-center justify-between gap-2 border-b border-slate-200 bg-white/85 px-4 backdrop-blur dark:border-slate-800 dark:bg-slate-950/85">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="rounded-lg p-1.5 hover:bg-slate-100 lg:hidden dark:hover:bg-slate-800"
          >
            <Menu className="h-4 w-4" />
          </button>
          <button type="button" onClick={() => navigate('hub')} className="flex items-center gap-2 font-bold">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500 to-indigo-600 text-white">
              <Code2 className="h-4 w-4" />
            </span>
            <span className="text-sm sm:text-base">编译原理期末冲刺</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('samples')}
            className="hidden items-center gap-1 rounded-lg bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-100 sm:inline-flex dark:bg-rose-950/60 dark:text-rose-300"
          >
            <Award className="h-3.5 w-3.5" /> 样题实战
          </button>
          <button
            type="button"
            onClick={() => navigate('practice')}
            className="hidden items-center gap-1 rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 md:inline-flex dark:bg-indigo-950/60 dark:text-indigo-300"
          >
            <BookOpenCheck className="h-3.5 w-3.5" /> 作业&amp;实验
          </button>
          <button
            type="button"
            onClick={() => navigate('resources')}
            className="hidden items-center gap-1 rounded-lg bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-700 hover:bg-teal-100 md:inline-flex dark:bg-teal-950/60 dark:text-teal-300"
          >
            <FolderArchive className="h-3.5 w-3.5" /> 资料索引
          </button>
        </div>

        <div className="flex items-center gap-2">
          <OnThisPageDropdown routeKey={route} />

          <button
            type="button"
            onClick={() => setRecallMode((v) => !v)}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${recallMode ? 'border-amber-500 bg-amber-500 text-white' : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700'}`}
          >
            {recallMode ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            背诵遮罩
          </button>

          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 dark:border-slate-700 dark:bg-slate-800">
            {([['system', Monitor], ['light', Sun], ['dark', Moon]] as const).map(([m, Icon]) => (
              <button
                key={m}
                type="button"
                onClick={() => setThemeMode(m)}
                className={`rounded p-1 ${themeMode === m ? 'bg-slate-200 text-slate-900 dark:bg-slate-600 dark:text-white' : 'text-slate-400'}`}
              >
                <Icon className="h-3.5 w-3.5" />
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="flex">
        <aside className="hidden w-60 shrink-0 border-r border-slate-200 bg-white/70 lg:block dark:border-slate-800 dark:bg-slate-950/50">
          <div className="sticky top-14 h-[calc(100vh-3.5rem)]">{sidebar}</div>
        </aside>

        {mobileOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div className="fixed inset-0 bg-slate-900/50" onClick={() => setMobileOpen(false)} />
            <aside className="relative z-10 h-full w-64 bg-white dark:bg-slate-950">{sidebar}</aside>
          </div>
        )}

        <main className="min-w-0 flex-1 pb-12">
          {route === 'hub' ? (
            <HubPage
              onNavigate={navigate}
              getStatus={getStatus}
              cycleStatus={cycleStatus}
              resetAll={resetAll}
              quizRecords={quizRecords}
              resetAllQuizzes={resetAllQuizzes}
            />
          ) : route === 'samples' ? (
            <SampleExamPage onNavigate={navigate} />
          ) : route === 'practice' ? (
            <PracticePage onNavigate={navigate} />
          ) : route === 'resources' ? (
            <ResourcesPage onNavigate={navigate} />
          ) : activeChapter ? (
            <ChapterView
              chapter={activeChapter}
              onNavigate={navigate}
              recallMode={recallMode}
              getStatus={getStatus}
              cycleStatus={cycleStatus}
              quizRecords={quizRecords}
              onSubmitQuiz={submitAnswer}
            />
          ) : null}
        </main>
      </div>
    </div>
  );
}

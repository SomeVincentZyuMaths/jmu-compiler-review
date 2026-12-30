import React, { useMemo, useState } from 'react';
import {
  Archive,
  ArrowLeft,
  Check,
  ChevronDown,
  Copy,
  Download,
  ExternalLink,
  FolderArchive,
  Search,
} from 'lucide-react';
import type { AppRoute } from '../data/chapters';
import {
  RELEASE_ARCHIVES,
  RESOURCE_ITEMS,
  type ResourceGroup,
  type ResourceItem,
} from '../data/resources';

interface ResourcesPageProps {
  onNavigate: (r: AppRoute) => void;
}

type FilterKey = '全部' | ResourceGroup;

const GROUP_ORDER: ResourceGroup[] = ['互动课件', '作业', '资料'];
const SUB_ORDER = [
  '总复习',
  '课堂讲义',
  '实验课件',
  '课后习题',
  '实验要求',
  '习题答案',
  '实践教程',
  '实验报告模板',
  '实验与示例程序',
  '大纲与日历',
  '软件工具',
];

function formatBytes(b: number): string {
  if (b >= 1048576) return `${(b / 1048576).toFixed(1)} MB`;
  if (b >= 1024) return `${Math.ceil(b / 1024)} KB`;
  return `${b} B`;
}

function extClass(ext: string): string {
  if (ext === 'PDF') return 'bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-300';
  if (ext === 'ZIP') return 'bg-teal-100 text-teal-800 dark:bg-teal-950/70 dark:text-teal-300';
  if (ext === 'EXE') return 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300';
  if (ext === 'MD') return 'bg-cyan-100 text-cyan-800 dark:bg-cyan-950/70 dark:text-cyan-300';
  return 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-300';
}

export const ResourcesPage: React.FC<ResourcesPageProps> = ({ onNavigate }) => {
  const [filter, setFilter] = useState<FilterKey>('全部');
  const [query, setQuery] = useState('');
  const [copiedSha, setCopiedSha] = useState<string | null>(null);
  const [openDetails, setOpenDetails] = useState<Record<string, boolean>>({});

  const counts = useMemo(() => {
    const c: Record<FilterKey, number> = { 全部: RESOURCE_ITEMS.length, 互动课件: 0, 作业: 0, 资料: 0 };
    for (const item of RESOURCE_ITEMS) c[item.group] += 1;
    return c;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RESOURCE_ITEMS.filter((item) => {
      if (filter !== '全部' && item.group !== filter) return false;
      if (!q) return true;
      const haystack = [
        item.group,
        item.subGroup,
        item.name,
        item.shortName,
        item.ghEnglishName,
        item.ghReleaseTag,
        item.date,
        item.sha256,
        item.detailText ?? '',
        item.problemNums ? item.problemNums.map((n) => `第${n}题`).join(' ') : '',
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [filter, query]);

  const sections = useMemo(() => {
    const map = new Map<string, { group: ResourceGroup; subGroup: string; items: ResourceItem[] }>();
    for (const item of filtered) {
      const k = `${item.group}::${item.subGroup}`;
      if (!map.has(k)) map.set(k, { group: item.group, subGroup: item.subGroup, items: [] });
      map.get(k)!.items.push(item);
    }
    return [...map.values()].sort(
      (a, b) =>
        GROUP_ORDER.indexOf(a.group) - GROUP_ORDER.indexOf(b.group) ||
        SUB_ORDER.indexOf(a.subGroup) - SUB_ORDER.indexOf(b.subGroup),
    );
  }, [filtered]);

  const copySha = async (sha: string) => {
    try {
      await navigator.clipboard.writeText(sha);
      setCopiedSha(sha);
      setTimeout(() => setCopiedSha((prev) => (prev === sha ? null : prev)), 1500);
    } catch {
      // ignore clipboard errors in restricted environments
    }
  };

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
          <span className="rounded-full bg-teal-100 px-2.5 py-0.5 font-semibold text-teal-800 dark:bg-teal-950/70 dark:text-teal-300">
            原离线 <code className="font-mono">复习索引.html</code> 已整合升级 · 共 {RESOURCE_ITEMS.length} 项
          </span>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="flex items-center gap-2.5 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              <FolderArchive className="h-7 w-7 text-teal-600 dark:text-teal-400" />
              课程资料与归档索引
            </h1>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400">
              汇总全部 15 份互动课件、12 份作业/实验要求与 33 份资料工具；每条记录均标注对应的
              <code className="mx-1 rounded bg-slate-200/80 px-1 py-0.5 font-mono text-[0.9em] text-teal-800 dark:bg-slate-800 dark:text-teal-200">
                ghEnglishName
              </code>
              、Release 标签与 SHA-256 校验值。
            </p>
          </div>
          <div className="relative w-full sm:w-80">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜中文名、英文名、题号、实验要求..."
              className="w-full rounded-xl border border-slate-300 bg-white py-2 pr-3 pl-9 text-xs text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>
        </div>

        {/* 3 个 GitHub Release 归档下载卡片 */}
        <div className="grid gap-3 md:grid-cols-3">
          {RELEASE_ARCHIVES.map((rel) => (
            <div
              key={rel.tag}
              className="flex flex-col justify-between gap-3 rounded-2xl border border-teal-200/80 bg-white p-4 shadow-sm dark:border-teal-900/50 dark:bg-slate-900/75"
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded bg-teal-600 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                    <Archive className="h-3 w-3" />
                    {rel.tag}
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {rel.count} 项 · {rel.sizeLabel}
                  </span>
                </div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">{rel.title}</div>
                <div className="truncate font-mono text-[10px] text-slate-500 dark:text-slate-400">
                  {rel.asset}
                </div>
              </div>
              <div className="flex gap-2 text-xs">
                <a
                  href={rel.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-teal-600 px-3 py-1.5 font-semibold text-white transition hover:bg-teal-700"
                >
                  <Download className="h-3.5 w-3.5" />
                  下载 ZIP
                </a>
                <a
                  href={rel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  title="查看 Release 说明与完整校验表"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* 栏目筛选条 */}
        <div className="sticky top-14 z-20 flex flex-wrap items-center gap-2 border-b border-slate-200 bg-slate-50/95 py-2.5 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
          {(['全部', '互动课件', '作业', '资料'] as FilterKey[]).map((key) => {
            const active = filter === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-slate-900 text-white dark:bg-teal-600 dark:text-white'
                    : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-800 dark:hover:bg-slate-800'
                }`}
              >
                {key}{' '}
                <span className="ml-0.5 font-mono text-[11px] opacity-80">{counts[key]}</span>
              </button>
            );
          })}
          <span className="ml-auto text-xs text-slate-500 dark:text-slate-400">
            当前显示 {filtered.length} / {RESOURCE_ITEMS.length} 项
          </span>
        </div>
      </div>

      {/* 分组列表 */}
      {sections.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-12 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-400">
          没有匹配 “{query}” 的资料或作业，试试清空关键词或切换筛选栏目。
        </div>
      ) : (
        <div className="space-y-6">
          {sections.map((sec) => (
            <section key={`${sec.group}-${sec.subGroup}`} className="space-y-2.5">
              <div className="flex items-center gap-2.5">
                <span className="border-r border-slate-300 pr-2.5 text-xs font-bold text-teal-700 dark:border-slate-700 dark:text-teal-400">
                  {sec.group}
                </span>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  {sec.subGroup}
                </h2>
                <span className="font-mono text-xs text-slate-400">{sec.items.length}</span>
              </div>

              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm divide-y divide-slate-200 dark:border-slate-800 dark:bg-slate-900/75 dark:divide-slate-800">
                {sec.items.map((item) => {
                  const isOpen = !!openDetails[item.name];
                  const isHomework = item.group === '作业';
                  const hasDetail = !!item.detailText;
                  return (
                    <div key={item.name} className="px-4 py-3 transition hover:bg-slate-50/80 dark:hover:bg-slate-800/40">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className={`min-w-[44px] rounded px-1.5 py-0.5 text-center font-mono text-[10px] font-bold ${extClass(item.ext)}`}>
                          {item.ext}
                        </span>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-semibold text-slate-900 dark:text-white" title={item.name}>
                              {item.shortName}
                            </span>
                            {isHomework && item.date && (
                              <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                                截止 {item.date}
                              </span>
                            )}
                          </div>
                          <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[10px]">
                            <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-teal-800 dark:bg-slate-800 dark:text-teal-300">
                              GH: {item.ghEnglishName}
                            </span>
                            <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-slate-600 dark:bg-slate-800/80 dark:text-slate-400">
                              {item.ghReleaseTag}
                            </span>
                            {!isHomework && item.date && (
                              <span className="font-mono text-slate-400">{item.date}</span>
                            )}
                          </div>
                        </div>

                        {/* 课后习题题号chips */}
                        {item.problemNums && (
                          <div className="flex flex-wrap items-center gap-1 text-xs text-slate-500">
                            <span className="mr-0.5 text-[11px]">题号</span>
                            {item.problemNums.map((num) => (
                              <span
                                key={num}
                                className="min-w-[24px] rounded bg-teal-50 px-1.5 py-0.5 text-center font-mono text-xs font-bold text-teal-700 ring-1 ring-teal-200/70 dark:bg-teal-950/60 dark:text-teal-300 dark:ring-teal-800/60"
                              >
                                {num}
                              </span>
                            ))}
                          </div>
                        )}

                        <div className="ml-auto flex items-center gap-2">
                          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                            {formatBytes(item.bytes)}
                          </span>
                          <button
                            type="button"
                            onClick={() => copySha(item.sha256)}
                            title={`复制 SHA-256: ${item.sha256}`}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2 py-1 font-mono text-[10px] text-slate-600 transition hover:border-teal-400 hover:text-teal-700 dark:border-slate-700 dark:text-slate-300 dark:hover:border-teal-500 dark:hover:text-teal-300"
                          >
                            {copiedSha === item.sha256 ? (
                              <>
                                <Check className="h-3 w-3 text-emerald-500" />
                                已复制
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" />
                                SHA
                              </>
                            )}
                          </button>
                          {hasDetail && (
                            <button
                              type="button"
                              onClick={() => setOpenDetails((p) => ({ ...p, [item.name]: !p[item.name] }))}
                              className="inline-flex items-center gap-1 rounded-lg bg-teal-50 px-2.5 py-1 text-[11px] font-semibold text-teal-800 transition hover:bg-teal-100 dark:bg-teal-950/60 dark:text-teal-200 dark:hover:bg-teal-900/60"
                            >
                              {isOpen ? '收起' : '查看要求'}
                              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                            </button>
                          )}
                          <a
                            href={item.ghDownloadUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={`从 ${item.ghReleaseTag} 下载归档包 (${item.ghArchiveAsset})`}
                            className="inline-flex items-center gap-1 rounded-lg border border-teal-300/80 bg-teal-50/70 px-2 py-1 text-[11px] font-semibold text-teal-800 transition hover:bg-teal-100 dark:border-teal-800 dark:bg-teal-950/40 dark:text-teal-200 dark:hover:bg-teal-900/60"
                          >
                            <Download className="h-3 w-3" />
                            ZIP
                          </a>
                        </div>
                      </div>

                      {hasDetail && (
                        <div className="accordion-panel" data-open={isOpen ? 'true' : 'false'}>
                          <div className="accordion-inner">
                            <pre className="mt-3 whitespace-pre-wrap rounded-xl bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700 dark:bg-slate-950/60 dark:text-slate-300">
                              {item.detailText}
                            </pre>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}

      <footer className="rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 text-xs leading-relaxed text-slate-500 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-400">
        说明：本页已完整整合原离线 <code className="font-mono">download/复习索引.html</code>。为避免 GitHub Release 自动剥离资产文件名中的中文导致重名/乱码，
        在线归档采用 3 个 UTF-8 ZIP 打包上传（解压后保留全部中文文件名）；每条记录同时登记了唯一英文名 <code className="font-mono">ghEnglishName</code> 与 SHA-256 方便核对。
        （公开展示的实验 2/3 命名示例已做学号姓名脱敏处理。）
      </footer>
    </div>
  );
};

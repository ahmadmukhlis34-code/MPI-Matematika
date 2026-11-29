import { ArrowLeft, ArrowRight, CheckCircle2, Circle } from 'lucide-react';
import { ReactNode } from 'react';
import { MODULES, ModuleId, ModuleMeta, ViewId } from '../types';

interface ModuleLayoutProps {
  meta: ModuleMeta;
  isCompleted: boolean;
  onNavigate: (view: ViewId) => void;
  children: ReactNode;
}

export function ModuleLayout({
  meta,
  isCompleted,
  onNavigate,
  children,
}: ModuleLayoutProps) {
  const currentIndex = MODULES.findIndex((m) => m.id === meta.id);
  const nextModule = currentIndex < MODULES.length - 1 ? MODULES[currentIndex + 1] : null;

  return (
    <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            <span>Bagian {meta.order} dari 4</span>
            <span aria-hidden="true">·</span>
            <span>{meta.stemContext}</span>
            <span aria-hidden="true">·</span>
            <span
              className={`inline-flex items-center gap-1 font-semibold ${
                isCompleted ? 'text-emerald-700' : 'text-slate-600'
              }`}
            >
              {isCompleted ? (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  <span>Selesai</span>
                </>
              ) : (
                <>
                  <Circle className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  <span>Sedang Dipelajari</span>
                </>
              )}
            </span>
          </div>

          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
            {meta.order}. {meta.title} — {meta.subtitle}
          </h1>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
        >
          <ArrowLeft className="h-4 w-4 text-slate-600" aria-hidden="true" />
          <span>Kembali ke Beranda</span>
        </button>
      </div>

      {children}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
        >
          <ArrowLeft className="h-4 w-4 text-slate-600" aria-hidden="true" />
          <span>Kembali ke Beranda</span>
        </button>

        {nextModule ? (
          <button
            type="button"
            onClick={() => onNavigate(nextModule.id as ModuleId)}
            className={`inline-flex min-h-10 items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
              isCompleted
                ? 'bg-sky-600 text-white hover:bg-sky-700'
                : 'border border-slate-300 bg-slate-100 text-slate-800 hover:bg-slate-200'
            }`}
          >
            <span>
              Lanjut ke Bagian {nextModule.order}: {nextModule.title}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>Selesai &amp; Lihat Ringkasan di Beranda</span>
          </button>
        )}
      </div>
    </main>
  );
}

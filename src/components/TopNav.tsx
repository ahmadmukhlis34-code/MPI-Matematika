import { Check } from 'lucide-react';
import { CompletionMap, MODULES, ModuleId, ViewId } from '../types';

interface TopNavProps {
  currentView: ViewId;
  completed: CompletionMap;
  onNavigate: (view: ViewId) => void;
}

export function TopNav({ currentView, completed, onNavigate }: TopNavProps) {
  const firstIncomplete = MODULES.find((m) => !completed[m.id])?.id ?? 'variabel';

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-display text-left text-base font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-sky-700 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 sm:text-lg"
        >
          Unsur-unsur Bentuk Aljabar
        </button>

        <nav aria-label="Menu materi berurutan" className="hidden md:flex items-center gap-6">
          {MODULES.map((mod) => {
            const isActive = currentView === mod.id;
            const isDone = completed[mod.id];
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onNavigate(mod.id)}
                className={`inline-flex items-center gap-1.5 border-b-2 py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                  isActive
                    ? 'border-sky-600 text-sky-700'
                    : 'border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                <span className="tabular-nums">{mod.order}.</span>
                <span>{mod.title}</span>
                {isDone && (
                  <Check
                    className="h-3.5 w-3.5 text-emerald-600 shrink-0"
                    strokeWidth={2.5}
                    aria-label="Selesai"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="shrink-0">
          {currentView === 'home' ? (
            <button
              type="button"
              onClick={() => onNavigate(firstIncomplete as ModuleId)}
              className="rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-sky-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 sm:text-sm"
            >
              Mulai Belajar
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 sm:text-sm"
            >
              Kembali ke Beranda
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

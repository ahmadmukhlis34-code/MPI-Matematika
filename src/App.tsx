import { useEffect, useState } from 'react';
import { HomePage } from './components/HomePage';
import { ModuleLayout } from './components/ModuleLayout';
import { TopNav } from './components/TopNav';
import { KoefisienModule } from './components/modules/KoefisienModule';
import { KonstantaModule } from './components/modules/KonstantaModule';
import { SukuModule } from './components/modules/SukuModule';
import { VariabelModule } from './components/modules/VariabelModule';
import { CompletionMap, MODULES, ModuleId, ViewId } from './types';

const STORAGE_KEY = 'mpi-stem-aljabar-progress-v1';

const DEFAULT_COMPLETED: CompletionMap = {
  variabel: false,
  koefisien: false,
  konstanta: false,
  suku: false,
};

function loadInitialProgress(): CompletionMap {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_COMPLETED;
    const parsed = JSON.parse(raw) as Partial<CompletionMap>;
    return {
      variabel: Boolean(parsed.variabel),
      koefisien: Boolean(parsed.koefisien),
      konstanta: Boolean(parsed.konstanta),
      suku: Boolean(parsed.suku),
    };
  } catch {
    return DEFAULT_COMPLETED;
  }
}

export default function App() {
  const [currentView, setCurrentView] = useState<ViewId>('home');
  const [completed, setCompleted] = useState<CompletionMap>(loadInitialProgress);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
    } catch {
      // Ignore storage write failure in restricted contexts
    }
  }, [completed]);

  const handleNavigate = (view: ViewId) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleComplete = (moduleId: ModuleId) => {
    setCompleted((prev) => ({
      ...prev,
      [moduleId]: true,
    }));
  };

  const handleResetProgress = () => {
    setCompleted(DEFAULT_COMPLETED);
  };

  const activeModuleMeta =
    currentView === 'home' ? null : MODULES.find((m) => m.id === currentView) ?? null;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <TopNav
        currentView={currentView}
        completed={completed}
        onNavigate={handleNavigate}
      />

      {currentView === 'home' && (
        <HomePage
          completed={completed}
          onNavigate={handleNavigate}
          onResetProgress={handleResetProgress}
        />
      )}

      {activeModuleMeta && (
        <ModuleLayout
          meta={activeModuleMeta}
          isCompleted={completed[activeModuleMeta.id]}
          onNavigate={handleNavigate}
        >
          {activeModuleMeta.id === 'variabel' && (
            <VariabelModule
              isCompleted={completed.variabel}
              onComplete={() => handleComplete('variabel')}
            />
          )}
          {activeModuleMeta.id === 'koefisien' && (
            <KoefisienModule
              isCompleted={completed.koefisien}
              onComplete={() => handleComplete('koefisien')}
            />
          )}
          {activeModuleMeta.id === 'konstanta' && (
            <KonstantaModule
              isCompleted={completed.konstanta}
              onComplete={() => handleComplete('konstanta')}
            />
          )}
          {activeModuleMeta.id === 'suku' && (
            <SukuModule
              isCompleted={completed.suku}
              onComplete={() => handleComplete('suku')}
            />
          )}
        </ModuleLayout>
      )}

      <footer className="mt-12 border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-5 text-xs text-slate-500 sm:px-6">
          <span>MPI STEM Matematika SMP Kelas VII · Unsur-unsur Bentuk Aljabar</span>
          <span>1) Variabel · 2) Koefisien · 3) Konstanta · 4) Suku</span>
        </div>
      </footer>
    </div>
  );
}

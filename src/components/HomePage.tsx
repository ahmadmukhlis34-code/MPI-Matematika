import { ArrowRight, CheckCircle2, RotateCcw, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { CompletionMap, MODULES, ModuleId, ViewId } from '../types';

interface HomePageProps {
  completed: CompletionMap;
  onNavigate: (view: ViewId) => void;
  onResetProgress: () => void;
}

type PreviewToken = '4' | 'x' | '3' | 'y' | '15' | null;

const PREVIEW_EXPLANATIONS: Record<Exclude<PreviewToken, null>, { label: string; detail: string }> = {
  '4': {
    label: 'Koefisien dari x',
    detail: 'Menunjukkan harga atau pengali tiap 1 unit panel surya (4 satuan per panel).',
  },
  x: {
    label: 'Variabel x',
    detail: 'Melambangkan banyaknya unit panel surya yang jumlahnya bisa berubah-ubah.',
  },
  '3': {
    label: 'Koefisien dari y',
    detail: 'Menunjukkan pengali tiap 1 batang pipa hidroponik (3 satuan per pipa).',
  },
  y: {
    label: 'Variabel y',
    detail: 'Melambangkan banyaknya pipa hidroponik yang dibutuhkan dalam proyek.',
  },
  '15': {
    label: 'Konstanta (+15)',
    detail: 'Biaya tetap pemasangan rangka dasar yang tidak bergantung pada jumlah panel atau pipa.',
  },
};

export function HomePage({ completed, onNavigate, onResetProgress }: HomePageProps) {
  const [selectedToken, setSelectedToken] = useState<PreviewToken>('x');
  const [imgFailed, setImgFailed] = useState(false);

  const completedCount = MODULES.filter((m) => completed[m.id]).length;
  const firstIncomplete = MODULES.find((m) => !completed[m.id])?.id ?? 'variabel';
  const allCompleted = completedCount === MODULES.length;

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <section className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-between space-y-6 lg:col-span-7">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600">
              <span>Matematika SMP Kelas VII</span>
              <span aria-hidden="true">·</span>
              <span>Kurikulum Merdeka</span>
              <span aria-hidden="true">·</span>
              <span>Pendekatan STEM</span>
            </div>

            <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12] text-balance">
              Macam-macam unsur bentuk aljabar
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-700">
              Bayangkan tim kelasmu merancang proyek <strong>Kebun Hidroponik &amp; Panel Surya Sekolah</strong>.
              Anggaran sistem dinyatakan dengan bentuk aljabar di bawah ini. Klik setiap bagian rumus untuk
              mengenali masalah pembentuknya sebelum memulai 4 bagian belajar berurutan.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-500">
                Masalah Kontekstual Proyek STEM · Klik bagian rumus untuk memeriksa unsurnya
              </span>
              <span className="text-xs font-medium text-sky-700 tabular-nums">
                {completedCount} dari 4 bagian selesai
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 rounded-lg bg-slate-50 px-4 py-3.5 math-expr text-xl font-semibold sm:text-2xl">
              <span className="text-slate-500 mr-1">Biaya =</span>
              <button
                type="button"
                onClick={() => setSelectedToken('4')}
                className={`rounded px-1.5 py-0.5 transition-colors focus-visible:outline-2 focus-visible:outline-sky-600 ${
                  selectedToken === '4'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                }`}
              >
                4
              </button>
              <button
                type="button"
                onClick={() => setSelectedToken('x')}
                className={`rounded px-1.5 py-0.5 italic transition-colors focus-visible:outline-2 focus-visible:outline-sky-600 ${
                  selectedToken === 'x'
                    ? 'bg-sky-600 text-white'
                    : 'bg-sky-50 text-sky-800 hover:bg-sky-100'
                }`}
              >
                x
              </button>
              <span className="text-slate-500 px-1">+</span>
              <button
                type="button"
                onClick={() => setSelectedToken('3')}
                className={`rounded px-1.5 py-0.5 transition-colors focus-visible:outline-2 focus-visible:outline-sky-600 ${
                  selectedToken === '3'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                }`}
              >
                3
              </button>
              <button
                type="button"
                onClick={() => setSelectedToken('y')}
                className={`rounded px-1.5 py-0.5 italic transition-colors focus-visible:outline-2 focus-visible:outline-sky-600 ${
                  selectedToken === 'y'
                    ? 'bg-sky-600 text-white'
                    : 'bg-sky-50 text-sky-800 hover:bg-sky-100'
                }`}
              >
                y
              </button>
              <span className="text-slate-500 px-1">+</span>
              <button
                type="button"
                onClick={() => setSelectedToken('15')}
                className={`rounded px-1.5 py-0.5 transition-colors focus-visible:outline-2 focus-visible:outline-sky-600 ${
                  selectedToken === '15'
                    ? 'bg-amber-600 text-white'
                    : 'bg-amber-50 text-amber-800 hover:bg-amber-100'
                }`}
              >
                15
              </button>
            </div>

            {selectedToken && (
              <div className="mt-3 flex flex-col gap-0.5 border-t border-slate-100 pt-3 text-sm">
                <span className="font-semibold text-slate-900">
                  {PREVIEW_EXPLANATIONS[selectedToken].label}
                </span>
                <span className="text-slate-600">{PREVIEW_EXPLANATIONS[selectedToken].detail}</span>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate(firstIncomplete as ModuleId)}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-700 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
            >
              <span>
                {allCompleted
                  ? 'Ulangi dari Bagian 1: Variabel'
                  : completedCount === 0
                  ? 'Mulai Bagian 1: Variabel'
                  : `Lanjut ke Bagian ${MODULES.find((m) => m.id === firstIncomplete)?.order}: ${
                      MODULES.find((m) => m.id === firstIncomplete)?.title
                    }`}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            {completedCount > 0 && (
              <button
                type="button"
                onClick={onResetProgress}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
              >
                <RotateCcw className="h-4 w-4 text-slate-500" aria-hidden="true" />
                <span>Reset Progres</span>
              </button>
            )}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="h-full overflow-hidden rounded-xl border border-slate-200 bg-white">
            {!imgFailed ? (
              <img
                src="/src/assets/images/stem_algebra_workbench_1795852432447.jpg"
                alt="Ilustrasi meja laboratorium STEM sekolah berisi panel surya, pipa hidroponik, dan balok neraca aljabar"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-64 w-full object-cover lg:h-full"
              />
            ) : (
              <div className="stem-grid-bg flex h-64 w-full flex-col items-center justify-center p-6 text-center lg:h-full">
                <Sparkles className="mb-3 h-10 w-10 text-sky-600" aria-hidden="true" />
                <p className="font-display text-lg font-semibold text-slate-900">
                  Laboratorium STEM Aljabar
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Panel Surya · Pipa Hidroponik · Neraca Massa
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {allCompleted && (
        <section
          aria-live="polite"
          className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-emerald-200 bg-emerald-50/70 px-5 py-4"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
            <div>
              <h2 className="font-display text-base font-bold text-emerald-950">
                Selamat! Keempat Bagian Unsur Bentuk Aljabar Telah Selesai
              </h2>
              <p className="text-sm text-emerald-900">
                Kamu sudah menuntaskan Variabel, Koefisien, Konstanta, dan Suku. Silakan buka kembali bagian mana pun untuk berlatih ulang.
              </p>
            </div>
          </div>
        </section>
      )}

      <section className="mt-10 border-t border-slate-200 pt-8" aria-labelledby="menu-bagian-heading">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="menu-bagian-heading"
              className="font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl"
            >
              Menu 4 Bagian Belajar Berurutan
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Ikuti urutan 1 hingga 4 untuk menguasai seluruh unsur bentuk aljabar secara menyeluruh.
            </p>
          </div>
          <div className="text-sm font-medium text-slate-700 tabular-nums">
            Progres: <span className="font-semibold text-slate-900">{completedCount} / 4</span> selesai
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {MODULES.map((mod) => {
            const isDone = completed[mod.id];
            return (
              <article
                key={mod.id}
                className={`flex flex-col justify-between rounded-xl border p-6 transition-colors ${
                  isDone
                    ? 'border-emerald-300 bg-white'
                    : 'border-slate-200 bg-white hover:border-sky-300'
                }`}
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-slate-500">
                      Bagian {mod.order} · {mod.stemContext}
                    </span>
                    {isDone ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                        <span>Selesai</span>
                      </span>
                    ) : (
                      <span className="text-xs font-medium text-slate-500">Belum Selesai</span>
                    )}
                  </div>

                  <h3 className="font-display text-xl font-bold text-slate-900">
                    {mod.order}) {mod.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-700">{mod.subtitle}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{mod.summary}</p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-4 border-t border-slate-100 pt-4">
                  <div className="text-xs text-slate-500">
                    Contoh:{' '}
                    <span className="math-expr font-semibold text-slate-800">{mod.exampleExpr}</span>
                    <span className="mx-1.5" aria-hidden="true">
                      →
                    </span>
                    <span className="font-semibold text-sky-700">{mod.highlightPart}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate(mod.id)}
                    className={`inline-flex min-h-10 items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 sm:text-sm ${
                      isDone
                        ? 'border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                        : 'bg-slate-900 text-white hover:bg-slate-800'
                    }`}
                  >
                    <span>{isDone ? 'Buka Ulang' : `Pelajari ${mod.title}`}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}

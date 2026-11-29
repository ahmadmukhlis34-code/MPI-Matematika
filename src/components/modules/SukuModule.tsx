import { CheckCircle2, Layers, RotateCcw, Scissors, XCircle } from 'lucide-react';
import { useState } from 'react';

interface SukuModuleProps {
  isCompleted: boolean;
  onComplete: () => void;
}

interface DissectPreset {
  id: string;
  expression: string;
  terms: { text: string; role: string }[];
  classification: string;
}

const PRESETS: DissectPreset[] = [
  {
    id: 'p1',
    expression: '5x + 3y - 2x + 8',
    terms: [
      { text: '5x', role: 'Suku bervariabel x' },
      { text: '+3y', role: 'Suku bervariabel y' },
      { text: '-2x', role: 'Suku bervariabel x' },
      { text: '+8', role: 'Konstanta' },
    ],
    classification: '4 Suku (Suku Banyak / Polinomial)',
  },
  {
    id: 'p2',
    expression: '4a² - 3a + 7',
    terms: [
      { text: '4a²', role: 'Suku bervariabel a²' },
      { text: '-3a', role: 'Suku bervariabel a' },
      { text: '+7', role: 'Konstanta' },
    ],
    classification: '3 Suku (Suku Tiga / Trinomial)',
  },
  {
    id: 'p3',
    expression: '6m - 5',
    terms: [
      { text: '6m', role: 'Suku bervariabel m' },
      { text: '-5', role: 'Konstanta' },
    ],
    classification: '2 Suku (Suku Dua / Binomial)',
  },
];

type BucketId = 'x' | 'y' | 'x2' | 'const';

interface SortTile {
  id: string;
  label: string;
  bucket: BucketId;
}

const SORT_TILES: SortTile[] = [
  { id: 't1', label: '4x', bucket: 'x' },
  { id: 't2', label: '3y', bucket: 'y' },
  { id: 't3', label: '-7x', bucket: 'x' },
  { id: 't4', label: '5x²', bucket: 'x2' },
  { id: 't5', label: '-2', bucket: 'const' },
  { id: 't6', label: '+9', bucket: 'const' },
];

const BUCKETS: { id: BucketId; title: string; hint: string }[] = [
  { id: 'x', title: 'Suku Sejenis Variabel x', hint: 'Hanya huruf x pangkat 1' },
  { id: 'y', title: 'Suku Sejenis Variabel y', hint: 'Hanya huruf y pangkat 1' },
  { id: 'x2', title: 'Suku Sejenis Variabel x²', hint: 'Berbeda dengan x karena pangkat 2' },
  { id: 'const', title: 'Suku Konstanta', hint: 'Bilangan tetap tanpa huruf' },
];

interface QuizItem {
  id: string;
  prompt: string;
  expression: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const SUKU_QUIZ: QuizItem[] = [
  {
    id: 's1',
    prompt: 'Ada berapa banyak suku pada bentuk aljabar 6a - 4b + c - 10?',
    expression: '6a - 4b + c - 10',
    options: ['2 suku', '3 suku', '4 suku', '5 suku'],
    correctIndex: 2,
    explanation:
      'Suku dipisahkan oleh tanda + atau -. Keempat sukunya adalah 6a, -4b, +c, dan -10.',
  },
  {
    id: 's2',
    prompt: 'Manakah pasangan suku yang SEJENIS?',
    expression: '5x, -3x², 8y, -2x, 8',
    options: ['5x dan -3x²', '5x dan -2x', '8y dan 8', '-3x² dan 8y'],
    correctIndex: 1,
    explanation:
      'Suku sejenis harus memiliki variabel dan pangkat yang persis sama. 5x dan -2x sama-sama bervariabel x pangkat 1.',
  },
  {
    id: 's3',
    prompt: 'Mengapa 4p dan 4p² disebut suku TAK SEJENIS?',
    expression: '4p + 4p²',
    options: [
      'Koefisiennya berbeda',
      'Pangkat variabelnya berbeda (p¹ dan p²)',
      'Tidak memiliki konstanta',
      'Keduanya bilangan positif',
    ],
    correctIndex: 1,
    explanation:
      'Meskipun hurufnya sama-sama p dan koefisiennya 4, pangkat variabelnya berbeda (pangkat 1 vs pangkat 2), sehingga tidak sejenis.',
  },
  {
    id: 's4',
    prompt: 'Pada bentuk 9k - m + 4, pernyataan mana yang tepat mengenai seluruh unsurnya?',
    expression: '9k - m + 4',
    options: [
      'Variabel: k dan m; Koefisien: 9 dan -1; Konstanta: 4; Banyak suku: 3',
      'Variabel: k dan m; Koefisien: 9 dan 1; Konstanta: 4; Banyak suku: 2',
      'Variabel: 9k dan m; Koefisien: 9; Konstanta: -1; Banyak suku: 3',
      'Variabel: k dan m; Koefisien: 9 dan 4; Konstanta: -1; Banyak suku: 3',
    ],
    correctIndex: 0,
    explanation:
      'Tepat! Terdapat 3 suku (9k, -m, +4), variabel k dan m, koefisien 9 (untuk k) dan -1 (untuk m), serta konstanta 4.',
  },
];

export function SukuModule({ isCompleted, onComplete }: SukuModuleProps) {
  const [presetIdx, setPresetIdx] = useState(0);
  const [dissected, setDissected] = useState(true);
  const [selectedTileId, setSelectedTileId] = useState<string | null>('t1');
  const [placed, setPlaced] = useState<Record<string, BucketId>>({});
  const [sortError, setSortError] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const preset = PRESETS[presetIdx];

  const remainingTiles = SORT_TILES.filter((t) => !placed[t.id]);
  const allSorted = remainingTiles.length === 0;

  const handleAssignBucket = (bucketId: BucketId) => {
    if (!selectedTileId) return;
    const tile = SORT_TILES.find((t) => t.id === selectedTileId);
    if (!tile) return;

    if (tile.bucket === bucketId) {
      const nextPlaced = { ...placed, [tile.id]: bucketId };
      setPlaced(nextPlaced);
      setSortError(null);
      const nextRemaining = SORT_TILES.find((t) => !nextPlaced[t.id]);
      setSelectedTileId(nextRemaining ? nextRemaining.id : null);
    } else {
      setSortError(
        `Suku ${tile.label} belum tepat masuk ke "${
          BUCKETS.find((b) => b.id === bucketId)?.title
        }". Periksa kesamaan huruf dan pangkatnya!`
      );
    }
  };

  const resetSort = () => {
    setPlaced({});
    setSelectedTileId('t1');
    setSortError(null);
  };

  const allQuizCorrect = SUKU_QUIZ.every((q) => answers[q.id] === q.correctIndex);

  const handleSelectAnswer = (quizId: string, optionIdx: number) => {
    const nextAnswers = { ...answers, [quizId]: optionIdx };
    setAnswers(nextAnswers);
    const willPassAll = SUKU_QUIZ.every((q) => nextAnswers[q.id] === q.correctIndex);
    if (willPassAll && !isCompleted) {
      onComplete();
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left Stage: Term Dissector + Like-Terms Sorting Lab */}
      <section className="space-y-5 lg:col-span-7">
        {/* Stage 1: Term Dissector */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                1. Pemotong Suku Bentuk Aljabar
              </h2>
              <p className="text-sm text-slate-600">
                Suku adalah bagian bentuk aljabar yang dipisahkan oleh operasi <span className="math-expr font-semibold">+</span> atau <span className="math-expr font-semibold">-</span>.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setDissected((d) => !d)}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              <Scissors className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{dissected ? 'Gabungkan Ekspresi' : 'Bedah Jadi Suku'}</span>
            </button>
          </div>

          <div className="mb-4 flex flex-wrap items-center gap-2">
            {PRESETS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPresetIdx(idx)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold math-expr transition-colors whitespace-nowrap shrink-0 ${
                  presetIdx === idx
                    ? 'border-sky-600 bg-sky-50 text-sky-800'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {p.expression}
              </button>
            ))}
          </div>

          <div className="stem-grid-bg rounded-xl border border-slate-200 p-4 sm:p-5">
            {!dissected ? (
              <div className="flex items-center justify-center rounded-lg border border-slate-200 bg-white py-8 math-expr text-2xl font-bold text-slate-900">
                {preset.expression}
              </div>
            ) : (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {preset.terms.map((term, i) => (
                    <div
                      key={`${preset.id}-${i}`}
                      className="rounded-lg border border-slate-200 bg-white p-3 text-center"
                    >
                      <div className="text-[11px] font-medium text-slate-500">Suku ke-{i + 1}</div>
                      <div className="mt-1 math-expr text-xl font-bold text-slate-900">
                        {term.text}
                      </div>
                      <div className="mt-1 text-xs text-sky-700 font-medium">{term.role}</div>
                    </div>
                  ))}
                </div>
                <div className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-700">
                  Klasifikasi: <strong className="text-slate-900">{preset.classification}</strong>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Stage 2: Sorting Workbench for Like Terms */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                2. Meja Sortir Suku Sejenis vs Tak Sejenis
              </h2>
              <p className="text-sm text-slate-600">
                Pilih satu kartu suku, lalu klik wadah kelompok yang sejenis (variabel dan pangkat harus sama).
              </p>
            </div>
            <button
              type="button"
              onClick={resetSort}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ulangi Sortir</span>
            </button>
          </div>

          {/* Unsorted Tiles */}
          <div className="mb-4 rounded-lg border border-slate-200 bg-slate-50 p-3.5">
            <div className="mb-2 text-xs font-semibold text-slate-600">
              Kartu Suku dari Ekspresi <span className="math-expr text-slate-900">4x + 3y - 7x + 5x² - 2 + 9</span>:
            </div>
            {remainingTiles.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {remainingTiles.map((tile) => {
                  const selected = selectedTileId === tile.id;
                  return (
                    <button
                      key={tile.id}
                      type="button"
                      onClick={() => {
                        setSelectedTileId(tile.id);
                        setSortError(null);
                      }}
                      className={`min-h-10 rounded-lg border px-4 py-2 math-expr text-base font-bold transition-colors ${
                        selected
                          ? 'border-sky-600 bg-sky-600 text-white'
                          : 'border-slate-300 bg-white text-slate-900 hover:border-sky-400'
                      }`}
                    >
                      {tile.label}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-emerald-800">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  <span>Semua suku berhasil dikelompokkan!</span>
                </span>
                <span className="math-expr text-sm text-slate-900">
                  Hasil penyederhanaan: 5x² - 3x + 3y + 7
                </span>
              </div>
            )}
          </div>

          {sortError && (
            <div className="mb-4 flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-800">
              <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" aria-hidden="true" />
              <span>{sortError}</span>
            </div>
          )}

          {/* 4 Buckets */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {BUCKETS.map((bucket) => {
              const items = SORT_TILES.filter((t) => placed[t.id] === bucket.id);
              return (
                <button
                  key={bucket.id}
                  type="button"
                  onClick={() => handleAssignBucket(bucket.id)}
                  disabled={allSorted}
                  className={`flex flex-col items-start justify-between rounded-xl border p-4 text-left transition-colors ${
                    allSorted
                      ? 'border-emerald-200 bg-emerald-50/40'
                      : selectedTileId
                      ? 'border-slate-300 bg-white hover:border-sky-500 hover:bg-sky-50/40 cursor-pointer'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                      <Layers className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
                      <span>{bucket.title}</span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-slate-500">{bucket.hint}</p>
                  </div>

                  <div className="mt-3 flex min-h-8 flex-wrap gap-1.5">
                    {items.length > 0 ? (
                      items.map((it) => (
                        <span
                          key={it.id}
                          className="rounded bg-emerald-600 px-2.5 py-1 math-expr text-xs font-semibold text-white"
                        >
                          {it.label}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs italic text-slate-400">Klik di sini untuk meletakkan</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Right Deck: Concept + Comprehensive Evaluation */}
      <aside className="space-y-5 lg:col-span-5">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-display text-base font-bold text-slate-900">
            Konsep Inti: Suku &amp; Suku Sejenis
          </h2>
          <ul className="mt-2 space-y-2 text-sm leading-relaxed text-slate-700">
            <li>
              <strong>Suku:</strong> Variabel beserta koefisiennya atau konstanta yang dipisahkan oleh
              tanda <span className="math-expr font-semibold">+</span> atau{' '}
              <span className="math-expr font-semibold">-</span>.
            </li>
            <li>
              <strong>Suku Sejenis:</strong> Suku-suku yang memiliki <em>variabel dan pangkat yang sama</em>{' '}
              (misal <span className="math-expr font-semibold">4x</span> dan{' '}
              <span className="math-expr font-semibold">-7x</span>). Hanya suku sejenis yang bisa
              dijumlahkan atau dikurangkan.
            </li>
          </ul>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="font-display text-base font-bold text-slate-900">
              Evaluasi Terpadu Bagian 4
            </h3>
            <span className="text-xs font-medium text-slate-600 tabular-nums">
              {SUKU_QUIZ.filter((q) => answers[q.id] === q.correctIndex).length} / {SUKU_QUIZ.length} benar
            </span>
          </div>

          <div className="space-y-5">
            {SUKU_QUIZ.map((q, idx) => {
              const chosen = answers[q.id];
              const isAnswered = chosen !== undefined;
              const isCorrect = chosen === q.correctIndex;

              return (
                <div key={q.id} className="border-t border-slate-100 pt-4 first:border-t-0 first:pt-0">
                  <p className="text-sm font-medium text-slate-900">
                    {idx + 1}. {q.prompt}
                  </p>
                  <div className="my-2 inline-block rounded bg-slate-100 px-2.5 py-1 math-expr text-sm font-semibold text-slate-800">
                    {q.expression}
                  </div>
                  <div className="mt-2 grid grid-cols-1 gap-2">
                    {q.options.map((opt, optIdx) => {
                      const active = chosen === optIdx;
                      const correctOpt = optIdx === q.correctIndex;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleSelectAnswer(q.id, optIdx)}
                          className={`min-h-10 rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors ${
                            active
                              ? correctOpt
                                ? 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold'
                                : 'border-rose-400 bg-rose-50 text-rose-900'
                              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div
                      className={`mt-2 flex items-start gap-2 text-xs ${
                        isCorrect ? 'text-emerald-800' : 'text-rose-800'
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
                      ) : (
                        <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600" aria-hidden="true" />
                      )}
                      <span>{isCorrect ? q.explanation : 'Belum tepat, cek variabel, pangkat, dan jumlah sukunya.'}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {allQuizCorrect && (
            <div className="mt-5 flex items-center gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-3 text-xs font-semibold text-emerald-900">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
              <span>Bagian 4 (Suku) selesai dan ditandai centang pada Beranda!</span>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}

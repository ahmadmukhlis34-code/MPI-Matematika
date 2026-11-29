import { Anchor, CheckCircle2, Rocket, RotateCcw, Wrench, XCircle } from 'lucide-react';
import { useState } from 'react';

interface KonstantaModuleProps {
  isCompleted: boolean;
  onComplete: () => void;
}

type SimMode = 'rocket' | 'robotics';

interface QuizItem {
  id: string;
  prompt: string;
  expression: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const KONSTANTA_QUIZ: QuizItem[] = [
  {
    id: 'c1',
    prompt: 'Manakah konstanta pada bentuk aljabar berikut?',
    expression: '7p - 9 + 2q',
    options: ['7', '2', '9', '-9'],
    correctIndex: 3,
    explanation:
      'Konstanta adalah suku bilangan yang berdiri sendiri tanpa variabel. Tanda kurang di depannya ikut terbawa, sehingga konstantanya adalah -9.',
  },
  {
    id: 'c2',
    prompt: 'Jika biaya pembuatan prototipe dirumuskan B = 15x + 25 (dalam ribuan rupiah), angka 25 menyatakan...',
    expression: '15x + 25',
    options: [
      'Harga setiap 1 modul tambahan',
      'Biaya tetap awal meskipun x = 0 modul',
      'Banyaknya modul yang dibeli',
      'Koefisien dari variabel x',
    ],
    correctIndex: 1,
    explanation:
      'Saat x = 0, nilai 15(0) + 25 = 25. Jadi 25 adalah konstanta yang besarnya tetap dan tidak bergantung pada x.',
  },
  {
    id: 'c3',
    prompt: 'Berapakah konstanta pada bentuk aljabar 4x + 2y?',
    expression: '4x + 2y',
    options: ['4', '2', '0', '6'],
    correctIndex: 2,
    explanation:
      'Tidak ada suku bilangan tanpa variabel pada 4x + 2y (sama artinya dengan 4x + 2y + 0), maka konstantanya adalah 0.',
  },
];

export function KonstantaModule({ isCompleted, onComplete }: KonstantaModuleProps) {
  const [mode, setMode] = useState<SimMode>('rocket');
  const [varVal, setVarVal] = useState(3);
  const [constantVal, setConstantVal] = useState(12);
  const [testedZero, setTestedZero] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const slope = mode === 'rocket' ? 4 : 5;
  const varName = mode === 'rocket' ? 't' : 'x';
  const unitLabel = mode === 'rocket' ? 'm' : 'rb';
  const variableTermVal = slope * varVal;
  const totalVal = variableTermVal + constantVal;

  const formatConstantExpr = (c: number) => {
    if (c === 0) return '';
    return c > 0 ? ` + ${c}` : ` - ${Math.abs(c)}`;
  };

  const allQuizCorrect = KONSTANTA_QUIZ.every((q) => answers[q.id] === q.correctIndex);

  const handleSelectAnswer = (quizId: string, optionIdx: number) => {
    const nextAnswers = { ...answers, [quizId]: optionIdx };
    setAnswers(nextAnswers);
    const willPassAll = KONSTANTA_QUIZ.every((q) => nextAnswers[q.id] === q.correctIndex);
    if (willPassAll && !isCompleted) {
      onComplete();
    }
  };

  // Coordinate graph mapping: x from 0..6, y from -10..50
  const mapX = (x: number) => 52 + (x / 6) * 320;
  const mapY = (y: number) => 165 - ((y + 10) / 60) * 140;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left Stage: Constant Baseline Coordinate & Stack Visualizer */}
      <section className="space-y-5 lg:col-span-7">
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Simulasi Nilai Tetap (Konstanta) pada Sistem STEM
              </h2>
              <p className="text-sm text-slate-600">
                Amati perbedaan antara suku bervariabel yang terus berubah dan konstanta yang tetap terkunci.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setVarVal(3);
                setConstantVal(12);
              }}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Simulasi</span>
            </button>
          </div>

          {/* Mode Toggle */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 p-2">
            <div className="flex items-center gap-1.5" role="group" aria-label="Pilih skenario simulasi">
              <button
                type="button"
                onClick={() => setMode('rocket')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  mode === 'rocket'
                    ? 'bg-white text-slate-900 shadow-sm border border-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Rocket className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                <span>Menara Roket Air</span>
              </button>
              <button
                type="button"
                onClick={() => setMode('robotics')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  mode === 'robotics'
                    ? 'bg-white text-slate-900 shadow-sm border border-slate-200'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Wrench className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
                <span>Biaya Tetap Kit Robotika</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setVarVal(0);
                setTestedZero(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-md bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-700 whitespace-nowrap shrink-0"
            >
              <Anchor className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Uji saat {varName} = 0</span>
            </button>
          </div>

          {/* Interactive Coordinate Graph & Breakdown */}
          <div className="stem-grid-bg rounded-xl border border-slate-200 p-4 sm:p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5">
              <div className="math-expr text-base font-bold text-slate-900 sm:text-lg">
                Hasil = <span className="text-sky-700">{slope}{varName}</span>
                <span className="text-amber-700">{formatConstantExpr(constantVal) || ' + 0'}</span>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-xs">
                <span className="text-sky-800 font-medium tabular-nums">
                  Bagian Variabel: <strong className="math-expr">{variableTermVal} {unitLabel}</strong>
                </span>
                <span className="text-amber-800 font-medium tabular-nums">
                  Konstanta Tetap: <strong className="math-expr">{constantVal} {unitLabel}</strong>
                </span>
                <span className="text-slate-900 font-semibold tabular-nums">
                  Total: <strong className="math-expr">{totalVal} {unitLabel}</strong>
                </span>
              </div>
            </div>

            <svg
              viewBox="0 0 400 190"
              className="w-full h-52 bg-white/90 rounded-lg border border-slate-200"
              role="img"
              aria-label={`Grafik nilai variabel ${varName} terhadap hasil dengan konstanta ${constantVal}`}
            >
              {/* Horizontal zero axis */}
              <line
                x1="46"
                y1={mapY(0)}
                x2="380"
                y2={mapY(0)}
                stroke="#94a3b8"
                strokeWidth="1.2"
              />
              {/* Vertical axis */}
              <line x1="52" y1="15" x2="52" y2="175" stroke="#94a3b8" strokeWidth="1.2" />

              {/* Constant Baseline Dashed Line */}
              <line
                x1="52"
                y1={mapY(constantVal)}
                x2="375"
                y2={mapY(constantVal)}
                stroke="#d97706"
                strokeWidth="2"
                strokeDasharray="5 4"
              />

              {/* Algebraic Line y = slope*x + constantVal */}
              <line
                x1={mapX(0)}
                y1={mapY(constantVal)}
                x2={mapX(6)}
                y2={mapY(slope * 6 + constantVal)}
                stroke="#0284c7"
                strokeWidth="2.5"
              />

              {/* Vertical distance showing variable contribution at current varVal */}
              {varVal > 0 && (
                <line
                  x1={mapX(varVal)}
                  y1={mapY(constantVal)}
                  x2={mapX(varVal)}
                  y2={mapY(totalVal)}
                  stroke="#0284c7"
                  strokeWidth="3"
                />
              )}

              {/* Constant Y-intercept dot */}
              <circle cx={mapX(0)} cy={mapY(constantVal)} r="5" fill="#d97706" />
              <text
                x={mapX(0) + 8}
                y={mapY(constantVal) - 6}
                fontSize="10"
                fontWeight="600"
                fill="#b45309"
                fontFamily="IBM Plex Mono"
              >
                Konstanta ({constantVal})
              </text>

              {/* Current state dot */}
              <circle cx={mapX(varVal)} cy={mapY(totalVal)} r="5.5" fill="#0f172a" />
              <text
                x={Math.min(315, mapX(varVal) + 8)}
                y={Math.max(24, mapY(totalVal) - 8)}
                fontSize="10"
                fontWeight="600"
                fill="#0f172a"
                fontFamily="IBM Plex Mono"
              >
                ({varVal}, {totalVal})
              </text>

              {/* X-axis ticks */}
              {[0, 1, 2, 3, 4, 5, 6].map((tick) => (
                <text
                  key={tick}
                  x={mapX(tick)}
                  y="182"
                  textAnchor="middle"
                  fontSize="10"
                  fill="#64748b"
                  fontFamily="IBM Plex Mono"
                >
                  {tick}
                </text>
              ))}
            </svg>

            <div className="mt-3 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-700">
              {varVal === 0 ? (
                <span>
                  <strong className="text-amber-700">Saat {varName} = 0:</strong> Suku{' '}
                  <span className="math-expr font-semibold">{slope}{varName}</span> bernilai 0, namun nilai
                  sistem tetap berada pada <strong className="math-expr">{constantVal} {unitLabel}</strong>{' '}
                  karena konstanta tidak terpengaruh oleh variabel.
                </span>
              ) : (
                <span>
                  Garis putus-putus jingga menunjukkan <strong>konstanta ({constantVal})</strong> yang
                  tetap datar di semua nilai {varName}, sementara selisih di atasnya adalah{' '}
                  <span className="math-expr font-semibold text-sky-700">{slope}{varName}</span>.
                </span>
              )}
            </div>
          </div>

          {/* Sliders */}
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="mb-2 flex items-center justify-between text-sm">
                <label htmlFor="slider-var-const" className="font-semibold text-slate-800">
                  Nilai Variabel (<span className="math-expr italic text-sky-700">{varName}</span>)
                </label>
                <span className="math-expr font-semibold text-slate-900 tabular-nums">
                  {varVal} {mode === 'rocket' ? 'detik' : 'modul'}
                </span>
              </div>
              <input
                id="slider-var-const"
                type="range"
                min={0}
                max={6}
                step={1}
                value={varVal}
                onChange={(e) => setVarVal(Number(e.target.value))}
                className="w-full accent-sky-600 cursor-pointer"
              />
              <div className="mt-1 flex justify-between text-xs text-slate-500 tabular-nums">
                <span>0</span>
                <span>6</span>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="mb-2 flex items-center justify-between text-sm">
                <label htmlFor="slider-constant" className="font-semibold text-slate-800">
                  Nilai Konstanta (<span className="math-expr text-amber-700">c</span>)
                </label>
                <span className="math-expr font-semibold text-amber-700 tabular-nums">
                  {constantVal} {unitLabel}
                </span>
              </div>
              <input
                id="slider-constant"
                type="range"
                min={-6}
                max={20}
                step={1}
                value={constantVal}
                onChange={(e) => setConstantVal(Number(e.target.value))}
                className="w-full accent-amber-600 cursor-pointer"
              />
              <div className="mt-1 flex justify-between text-xs text-slate-500 tabular-nums">
                <span>-6</span>
                <span>0</span>
                <span>+20</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Right Deck */}
      <aside className="space-y-5 lg:col-span-5">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-display text-base font-bold text-slate-900">
            Konsep Inti: Apa itu Konstanta?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            <strong>Konstanta</strong> adalah suku pada bentuk aljabar yang berupa bilangan tetap dan{' '}
            <strong>tidak memuat variabel</strong>. Jika nilai variabel diganti berapa pun, nilai
            konstanta tidak akan ikut berubah.
          </p>
          {testedZero && (
            <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Kamu sudah menguji kondisi {varName} = 0 untuk membuktikan nilai konstanta!</span>
            </div>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="font-display text-base font-bold text-slate-900">
              Uji Pemahaman Bagian 3
            </h3>
            <span className="text-xs font-medium text-slate-600 tabular-nums">
              {KONSTANTA_QUIZ.filter((q) => answers[q.id] === q.correctIndex).length} / {KONSTANTA_QUIZ.length} benar
            </span>
          </div>

          <div className="space-y-5">
            {KONSTANTA_QUIZ.map((q, idx) => {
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
                  <div className="mt-2 grid grid-cols-2 gap-2">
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
                      <span>{isCorrect ? q.explanation : 'Belum tepat, ingat bahwa konstanta tidak punya huruf variabel.'}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {allQuizCorrect && (
            <div className="mt-5 flex items-center gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-3 text-xs font-semibold text-emerald-900">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
              <span>Bagian 3 (Konstanta) selesai dan ditandai centang pada Beranda!</span>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}

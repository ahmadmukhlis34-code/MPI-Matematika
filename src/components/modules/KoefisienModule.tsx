import { CheckCircle2, RotateCcw, Scale, XCircle } from 'lucide-react';
import { useState } from 'react';

interface KoefisienModuleProps {
  isCompleted: boolean;
  onComplete: () => void;
}

interface TargetMission {
  id: string;
  label: string;
  baseX: number;
  targetLoad: number;
  hint: string;
}

const MISSIONS: TargetMission[] = [
  {
    id: 'm1',
    label: 'Misi 1: Capai total massa +20 kg saat massa blok x = 4 kg',
    baseX: 4,
    targetLoad: 20,
    hint: 'Berapa kali lipat blok 4 kg agar menjadi 20 kg?',
  },
  {
    id: 'm2',
    label: 'Misi 2: Capai gaya tarik berlawanan -8 kg saat massa blok x = 4 kg',
    baseX: 4,
    targetLoad: -8,
    hint: 'Gunakan koefisien negatif agar arah pengali berlawanan.',
  },
  {
    id: 'm3',
    label: 'Misi 3: Capai massa tepat +4 kg (1 blok x) saat x = 4 kg',
    baseX: 4,
    targetLoad: 4,
    hint: 'Koefisien 1 membuat 1x cukup ditulis sebagai x!',
  },
];

interface QuizItem {
  id: string;
  prompt: string;
  expression: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const KOEFISIEN_QUIZ: QuizItem[] = [
  {
    id: 'k1',
    prompt: 'Berapakah koefisien dari variabel y pada bentuk aljabar berikut?',
    expression: '3x - 5y + 12',
    options: ['5', '-5', '3', '12'],
    correctIndex: 1,
    explanation:
      'Tanda negatif di depan 5y ikut menjadi bagian koefisiennya. Jadi koefisien dari y adalah -5.',
  },
  {
    id: 'k2',
    prompt: 'Berapakah koefisien dari variabel a pada bentuk aljabar berikut?',
    expression: '-a + 6b - 4',
    options: ['0', '1', '-1', '6'],
    correctIndex: 2,
    explanation:
      'Bentuk -a berarti -1 × a. Angka 1 tidak ditulis, sehingga koefisien dari a adalah -1.',
  },
  {
    id: 'k3',
    prompt: 'Dalam rangkaian listrik STEM, tegangan total dirumuskan V = I · R. Jika arus I = 10 A ditulis 10R, angka 10 berperan sebagai...',
    expression: '10R',
    options: ['Variabel', 'Konstanta', 'Koefisien dari R', 'Pangkat'],
    correctIndex: 2,
    explanation:
      'Angka 10 berada tepat di depan variabel R dan mengalikannya, sehingga 10 adalah koefisien dari R.',
  },
];

export function KoefisienModule({ isCompleted, onComplete }: KoefisienModuleProps) {
  const [coeff, setCoeff] = useState(3);
  const [baseX, setBaseX] = useState(4);
  const [solvedMissions, setSolvedMissions] = useState<string[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const totalLoad = coeff * baseX;

  const formatTerm = (k: number) => {
    if (k === 0) return '0';
    if (k === 1) return 'x';
    if (k === -1) return '-x';
    return `${k}x`;
  };

  const activeMission = MISSIONS.find((m) => !solvedMissions.includes(m.id)) ?? MISSIONS[MISSIONS.length - 1];

  const handleSliderCoeff = (nextK: number) => {
    setCoeff(nextK);
    checkMissionMatch(nextK, baseX);
  };

  const handleSliderBaseX = (nextX: number) => {
    setBaseX(nextX);
    checkMissionMatch(coeff, nextX);
  };

  const checkMissionMatch = (kVal: number, xVal: number) => {
    MISSIONS.forEach((m) => {
      if (xVal === m.baseX && kVal * xVal === m.targetLoad && !solvedMissions.includes(m.id)) {
        setSolvedMissions((prev) => (prev.includes(m.id) ? prev : [...prev, m.id]));
      }
    });
  };

  const allQuizCorrect = KOEFISIEN_QUIZ.every((q) => answers[q.id] === q.correctIndex);

  const handleSelectAnswer = (quizId: string, optionIdx: number) => {
    const nextAnswers = { ...answers, [quizId]: optionIdx };
    setAnswers(nextAnswers);
    const willPassAll = KOEFISIEN_QUIZ.every((q) => nextAnswers[q.id] === q.correctIndex);
    if (willPassAll && !isCompleted) {
      onComplete();
    }
  };

  const beamAngle = Math.max(-16, Math.min(16, totalLoad * 0.65));

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left Stage: Mass Multiplier Scale Simulator */}
      <section className="space-y-5 lg:col-span-7">
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Laboratorium Neraca Massa &amp; Pengali Koefisien
              </h2>
              <p className="text-sm text-slate-600">
                Ubah pengali (koefisien) di depan variabel <span className="math-expr italic font-semibold">x</span> untuk melihat perubahan tumpukan beban.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setCoeff(3);
                setBaseX(4);
              }}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Neraca</span>
            </button>
          </div>

          {/* Interactive SVG Scale & Multiplier Visualizer */}
          <div className="stem-grid-bg rounded-xl border border-slate-200 p-4 sm:p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
                <Scale className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                <span>Penulisan Aljabar:</span>
                <span className="math-expr text-base font-bold text-slate-900">
                  {formatTerm(coeff)}
                </span>
              </div>
              <div className="flex items-center gap-4 text-xs text-slate-600">
                <span>
                  Koefisien:{' '}
                  <strong className="math-expr text-sm text-emerald-700 tabular-nums">{coeff}</strong>
                </span>
                <span>
                  Total Beban:{' '}
                  <strong className="math-expr text-sm text-slate-900 tabular-nums">
                    {totalLoad} kg
                  </strong>
                </span>
              </div>
            </div>

            <svg
              viewBox="0 0 420 210"
              className="w-full h-52"
              role="img"
              aria-label={`Neraca massa menunjukkan ${coeff} kali blok x (${baseX} kg) sama dengan ${totalLoad} kg`}
            >
              {/* Base Stand */}
              <polygon points="185,195 235,195 220,160 200,160" fill="#475569" />
              <rect x="206" y="75" width="8" height="90" rx="2" fill="#64748b" />
              <circle cx="210" cy="75" r="7" fill="#0f172a" />

              {/* Tilting Beam */}
              <g transform={`rotate(${beamAngle} 210 75)`}>
                <rect x="50" y="71" width="320" height="8" rx="4" fill="#334155" />

                {/* Left Reference Pan (0 kg Baseline) */}
                <line x1="80" y1="79" x2="80" y2="118" stroke="#94a3b8" strokeWidth="2" />
                <rect x="48" y="118" width="64" height="8" rx="3" fill="#64748b" />
                <text x="80" y="142" textAnchor="middle" fontSize="11" fill="#475569" fontFamily="IBM Plex Mono">
                  Acuan 0 kg
                </text>

                {/* Right Variable Multiplier Pan */}
                <line x1="335" y1="79" x2="335" y2="118" stroke="#94a3b8" strokeWidth="2" />
                <rect x="285" y="118" width="100" height="8" rx="3" fill="#0f172a" />

                {/* Multiplier Blocks */}
                {coeff > 0 &&
                  Array.from({ length: coeff }).map((_, idx) => {
                    const col = idx % 3;
                    const row = Math.floor(idx / 3);
                    const bx = 292 + col * 30;
                    const by = 92 - row * 26;
                    return (
                      <g key={idx}>
                        <rect
                          x={bx}
                          y={by}
                          width="26"
                          height="22"
                          rx="4"
                          fill="#059669"
                          stroke="#047857"
                          strokeWidth="1.5"
                        />
                        <text
                          x={bx + 13}
                          y={by + 15}
                          textAnchor="middle"
                          fontSize="11"
                          fontWeight="600"
                          fill="#ffffff"
                          fontFamily="IBM Plex Mono"
                        >
                          x
                        </text>
                      </g>
                    );
                  })}

                {/* Negative Counter-lift Blocks */}
                {coeff < 0 &&
                  Array.from({ length: Math.abs(coeff) }).map((_, idx) => {
                    const bx = 294 + idx * 24;
                    return (
                      <g key={idx}>
                        <rect
                          x={bx}
                          y="40"
                          width="21"
                          height="22"
                          rx="4"
                          fill="#d97706"
                          stroke="#b45309"
                          strokeWidth="1.5"
                        />
                        <text
                          x={bx + 10.5}
                          y="55"
                          textAnchor="middle"
                          fontSize="10"
                          fontWeight="600"
                          fill="#ffffff"
                          fontFamily="IBM Plex Mono"
                        >
                          -x
                        </text>
                      </g>
                    );
                  })}

                {coeff === 0 && (
                  <text x="335" y="106" textAnchor="middle" fontSize="11" fill="#64748b" fontFamily="IBM Plex Mono">
                    0 blok (kosong)
                  </text>
                )}
              </g>
            </svg>

            {/* Special note for k = 1 or k = -1 */}
            <div className="mt-3 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-700">
              {coeff === 1 ? (
                <span>
                  <strong className="text-emerald-700">Perhatian Koefisien 1:</strong> Bentuk{' '}
                  <span className="math-expr font-semibold">1x</span> dalam aljabar cukup ditulis{' '}
                  <span className="math-expr font-semibold">x</span>. Koefisiennya tetap bernilai <strong>1</strong>.
                </span>
              ) : coeff === -1 ? (
                <span>
                  <strong className="text-amber-700">Perhatian Koefisien -1:</strong> Bentuk{' '}
                  <span className="math-expr font-semibold">-1x</span> cukup ditulis{' '}
                  <span className="math-expr font-semibold">-x</span>. Koefisiennya bernilai <strong>-1</strong>.
                </span>
              ) : coeff === 0 ? (
                <span>
                  <strong className="text-slate-900">Koefisien 0:</strong> Hasil{' '}
                  <span className="math-expr font-semibold">0 × {baseX} = 0</span>, sehingga sukunya menghilang.
                </span>
              ) : (
                <span>
                  Bentuk <span className="math-expr font-semibold">{formatTerm(coeff)}</span> berarti koefisien{' '}
                  <strong className="math-expr">{coeff}</strong> mengalikan nilai variabel{' '}
                  <span className="math-expr italic">x</span> = {baseX} kg menjadi{' '}
                  <strong className="math-expr tabular-nums">{totalLoad} kg</strong>.
                </span>
              )}
            </div>
          </div>

          {/* Sliders */}
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="mb-2 flex items-center justify-between text-sm">
                <label htmlFor="slider-coeff" className="font-semibold text-slate-800">
                  Koefisien Pengali (<span className="math-expr">k</span>)
                </label>
                <span className="math-expr font-semibold text-emerald-700 tabular-nums">{coeff}</span>
              </div>
              <input
                id="slider-coeff"
                type="range"
                min={-4}
                max={6}
                step={1}
                value={coeff}
                onChange={(e) => handleSliderCoeff(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
              <div className="mt-1 flex justify-between text-xs text-slate-500 tabular-nums">
                <span>-4</span>
                <span>0</span>
                <span>+6</span>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="mb-2 flex items-center justify-between text-sm">
                <label htmlFor="slider-basex" className="font-semibold text-slate-800">
                  Nilai Blok Variabel <span className="math-expr italic">x</span>
                </label>
                <span className="math-expr font-semibold text-sky-700 tabular-nums">{baseX} kg</span>
              </div>
              <input
                id="slider-basex"
                type="range"
                min={2}
                max={5}
                step={1}
                value={baseX}
                onChange={(e) => handleSliderBaseX(Number(e.target.value))}
                className="w-full accent-sky-600 cursor-pointer"
              />
              <div className="mt-1 flex justify-between text-xs text-slate-500 tabular-nums">
                <span>2 kg</span>
                <span>5 kg</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Right Deck: Concept + Missions + Quiz */}
      <aside className="space-y-5 lg:col-span-5">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-display text-base font-bold text-slate-900">
            Konsep Inti: Apa itu Koefisien?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            <strong>Koefisien</strong> adalah faktor bilangan yang mengalikan variabel pada suatu suku
            bentuk aljabar. Perhatikan tandanya (<span className="math-expr">+</span> atau{' '}
            <span className="math-expr">-</span>) selalu melekat pada koefisien.
          </p>
        </div>

        {/* Interactive Balance Missions */}
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-slate-900">
              Tantangan Target Neraca
            </h3>
            <span className="text-xs font-medium text-slate-600 tabular-nums">
              {solvedMissions.length} / {MISSIONS.length} tercapai
            </span>
          </div>

          <div className="space-y-2.5">
            {MISSIONS.map((m) => {
              const done = solvedMissions.includes(m.id);
              const isCurrent = activeMission.id === m.id && !done;
              return (
                <div
                  key={m.id}
                  className={`rounded-lg border px-3.5 py-2.5 text-xs ${
                    done
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                      : isCurrent
                      ? 'border-sky-200 bg-sky-50 text-slate-900'
                      : 'border-slate-200 bg-slate-50 text-slate-600'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 font-semibold">
                    <span>{m.label}</span>
                    {done && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />}
                  </div>
                  {!done && isCurrent && <p className="mt-1 text-slate-600">{m.hint}</p>}
                </div>
              );
            })}
          </div>
        </div>

        {/* 3-Question Verification */}
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="font-display text-base font-bold text-slate-900">
              Uji Pemahaman Bagian 2
            </h3>
            <span className="text-xs font-medium text-slate-600 tabular-nums">
              {KOEFISIEN_QUIZ.filter((q) => answers[q.id] === q.correctIndex).length} / {KOEFISIEN_QUIZ.length} benar
            </span>
          </div>

          <div className="space-y-5">
            {KOEFISIEN_QUIZ.map((q, idx) => {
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
                      <span>{isCorrect ? q.explanation : 'Belum tepat, cek tanda +/- atau angka di depan variabel.'}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {allQuizCorrect && (
            <div className="mt-5 flex items-center gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-3 text-xs font-semibold text-emerald-900">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
              <span>Bagian 2 (Koefisien) selesai dan ditandai centang pada Beranda!</span>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}

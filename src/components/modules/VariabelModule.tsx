import { CheckCircle2, RotateCcw, Sun, Sprout, XCircle } from 'lucide-react';
import { useState } from 'react';

interface VariabelModuleProps {
  isCompleted: boolean;
  onComplete: () => void;
}

type SymbolPair = { v1: string; v2: string };

const SYMBOL_PAIRS: SymbolPair[] = [
  { v1: 'x', v2: 'y' },
  { v1: 'p', v2: 'q' },
  { v1: 'a', v2: 'b' },
];

interface QuizItem {
  id: string;
  prompt: string;
  expression: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const VARIABEL_QUIZ: QuizItem[] = [
  {
    id: 'v1',
    prompt: 'Manakah yang merupakan variabel pada bentuk aljabar berikut?',
    expression: '5m - 2n + 9',
    options: ['5 dan -2', 'm dan n', '9 saja', '5m dan 9'],
    correctIndex: 1,
    explanation:
      'Variabel adalah simbol huruf yang mewakili nilai yang belum diketahui atau dapat berubah, yaitu m dan n.',
  },
  {
    id: 'v2',
    prompt: 'Satu kotak kit robot berisi r baterai. Jika sekolah membeli 4 kotak lalu mendapat bonus 3 baterai satuan, huruf r menyatakan...',
    expression: '4r + 3',
    options: [
      'Jumlah kotak robot yang dibeli',
      'Banyaknya baterai dalam 1 kotak kit',
      'Total baterai bonus dari toko',
      'Harga 1 kotak kit robot',
    ],
    correctIndex: 1,
    explanation:
      'Karena 4 dikalikan dengan r, maka 4 adalah banyaknya kotak dan variabel r mewakili jumlah baterai per kotak.',
  },
  {
    id: 'v3',
    prompt: 'Jika nilai variabel p = 6 pada ekspresi daya panel 15p + 10, berapakah total dayanya?',
    expression: '15p + 10',
    options: ['70 Watt', '90 Watt', '100 Watt', '156 Watt'],
    correctIndex: 2,
    explanation:
      'Substitusi p = 6 menghasilkan 15(6) + 10 = 90 + 10 = 100 Watt. Nilai ekspresi ikut berubah saat variabel diubah.',
  },
];

export function VariabelModule({ isCompleted, onComplete }: VariabelModuleProps) {
  const [pairIndex, setPairIndex] = useState(0);
  const [panelCount, setPanelCount] = useState(3);
  const [pipeCount, setPipeCount] = useState(4);
  const [spottedTokens, setSpottedTokens] = useState<string[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const pair = SYMBOL_PAIRS[pairIndex];
  const totalWatt = 15 * panelCount;
  const totalHoles = 10 * pipeCount;

  const inspectTokens = [
    { id: '4', text: '4', isVar: false },
    { id: 'p', text: 'p', isVar: true },
    { id: '+', text: '+', isVar: false },
    { id: '7', text: '7', isVar: false },
    { id: 'q', text: 'q', isVar: true },
    { id: '-', text: '-', isVar: false },
    { id: '12', text: '12', isVar: false },
  ];

  const handleSpotToken = (tokenId: string) => {
    setSpottedTokens((prev) =>
      prev.includes(tokenId) ? prev.filter((id) => id !== tokenId) : [...prev, tokenId]
    );
  };

  const spotterSolved =
    spottedTokens.includes('p') &&
    spottedTokens.includes('q') &&
    spottedTokens.length === 2;

  const allQuizCorrect = VARIABEL_QUIZ.every((q) => answers[q.id] === q.correctIndex);

  const handleSelectAnswer = (quizId: string, optionIdx: number) => {
    const nextAnswers = { ...answers, [quizId]: optionIdx };
    setAnswers(nextAnswers);

    const willPassAll = VARIABEL_QUIZ.every((q) => nextAnswers[q.id] === q.correctIndex);
    if (willPassAll && !isCompleted) {
      onComplete();
    }
  };

  const resetSim = () => {
    setPairIndex(0);
    setPanelCount(3);
    setPipeCount(4);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left Stage: Interactive STEM Simulation */}
      <section className="space-y-5 lg:col-span-7">
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Simulator Kebun Hidroponik &amp; Panel Surya
              </h2>
              <p className="text-sm text-slate-600">
                Geser nilai pengubah untuk melihat bagaimana huruf variabel mewakili jumlah perangkat STEM yang berubah-ubah.
              </p>
            </div>
            <button
              type="button"
              onClick={resetSim}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Simulasi</span>
            </button>
          </div>

          {/* Variable Symbol Switcher */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5">
            <span className="text-xs font-semibold text-slate-700">
              Pilih Huruf Simbol Variabel:
            </span>
            <div className="flex items-center gap-1.5" role="group" aria-label="Pilih huruf variabel">
              {SYMBOL_PAIRS.map((item, idx) => (
                <button
                  key={item.v1}
                  type="button"
                  onClick={() => setPairIndex(idx)}
                  className={`rounded-md px-3 py-1 text-xs font-semibold math-expr transition-colors whitespace-nowrap shrink-0 ${
                    pairIndex === idx
                      ? 'bg-sky-600 text-white'
                      : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {item.v1} &amp; {item.v2}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive SVG Visual Canvas */}
          <div className="stem-grid-bg rounded-xl border border-slate-200 p-4 sm:p-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* Solar Panel Zone */}
              <div className="rounded-lg border border-sky-200 bg-white/95 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                    <Sun className="h-4 w-4 text-amber-600" aria-hidden="true" />
                    <span>Unit Panel Surya</span>
                  </div>
                  <span className="math-expr text-sm font-semibold text-sky-700 tabular-nums">
                    {pair.v1} = {panelCount} unit
                  </span>
                </div>

                <svg
                  viewBox="0 0 240 110"
                  className="w-full h-28"
                  role="img"
                  aria-label={`Visualisasi ${panelCount} unit panel surya`}
                >
                  {Array.from({ length: 6 }).map((_, i) => {
                    const active = i < panelCount;
                    const col = i % 3;
                    const row = Math.floor(i / 3);
                    const xPos = 14 + col * 74;
                    const yPos = 10 + row * 48;
                    return (
                      <g key={i} opacity={active ? 1 : 0.22}>
                        <rect
                          x={xPos}
                          y={yPos}
                          width="64"
                          height="38"
                          rx="4"
                          fill={active ? '#0284c7' : '#cbd5e1'}
                          stroke={active ? '#0369a1' : '#94a3b8'}
                          strokeWidth="1.5"
                        />
                        <line x1={xPos + 21} y1={yPos} x2={xPos + 21} y2={yPos + 38} stroke="#e0f2fe" strokeWidth="1" />
                        <line x1={xPos + 42} y1={yPos} x2={xPos + 42} y2={yPos + 38} stroke="#e0f2fe" strokeWidth="1" />
                        <line x1={xPos} y1={yPos + 19} x2={xPos + 64} y2={yPos + 19} stroke="#e0f2fe" strokeWidth="1" />
                      </g>
                    );
                  })}
                </svg>

                <div className="mt-2 flex items-center justify-between border-t border-slate-100 pt-2 text-xs text-slate-600">
                  <span>15 Watt / unit</span>
                  <span className="math-expr font-semibold text-slate-900 tabular-nums">
                    15{pair.v1} = {totalWatt} W
                  </span>
                </div>
              </div>

              {/* Hydroponic Pipe Zone */}
              <div className="rounded-lg border border-emerald-200 bg-white/95 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                    <Sprout className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                    <span>Pipa Hidroponik</span>
                  </div>
                  <span className="math-expr text-sm font-semibold text-emerald-700 tabular-nums">
                    {pair.v2} = {pipeCount} pipa
                  </span>
                </div>

                <svg
                  viewBox="0 0 240 110"
                  className="w-full h-28"
                  role="img"
                  aria-label={`Visualisasi ${pipeCount} batang pipa hidroponik`}
                >
                  {Array.from({ length: 8 }).map((_, i) => {
                    const active = i < pipeCount;
                    const xPos = 12 + i * 28;
                    return (
                      <g key={i} opacity={active ? 1 : 0.2}>
                        <rect
                          x={xPos}
                          y="24"
                          width="18"
                          height="76"
                          rx="4"
                          fill={active ? '#ecfdf5' : '#e2e8f0'}
                          stroke={active ? '#059669' : '#94a3b8'}
                          strokeWidth="1.5"
                        />
                        <circle cx={xPos + 9} cy="44" r="3.5" fill={active ? '#10b981' : '#94a3b8'} />
                        <circle cx={xPos + 9} cy="64" r="3.5" fill={active ? '#10b981' : '#94a3b8'} />
                        <circle cx={xPos + 9} cy="84" r="3.5" fill={active ? '#10b981' : '#94a3b8'} />
                        {active && (
                          <path
                            d={`M${xPos + 9} 24 C${xPos + 3} 14, ${xPos + 15} 10, ${xPos + 9} 6`}
                            stroke="#059669"
                            strokeWidth="2.5"
                            fill="none"
                            strokeLinecap="round"
                          />
                        )}
                      </g>
                    );
                  })}
                </svg>

                <div className="mt-2 flex items-center justify-between border-t border-slate-100 pt-2 text-xs text-slate-600">
                  <span>10 lubang / pipa</span>
                  <span className="math-expr font-semibold text-slate-900 tabular-nums">
                    10{pair.v2} = {totalHoles} lubang
                  </span>
                </div>
              </div>
            </div>

            {/* Live Combined Algebraic Model */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3">
              <div>
                <div className="text-xs font-medium text-slate-500">
                  Model Aljabar Gabungan (Skor Kapasitas Sistem)
                </div>
                <div className="math-expr text-lg font-semibold text-slate-900">
                  15<span className="text-sky-700 italic">{pair.v1}</span> + 10
                  <span className="text-emerald-700 italic">{pair.v2}</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs font-medium text-slate-500">Nilai Saat Ini</div>
                <div className="math-expr text-lg font-bold text-slate-900 tabular-nums">
                  {totalWatt} + {totalHoles} = {totalWatt + totalHoles} satuan
                </div>
              </div>
            </div>
          </div>

          {/* Sliders */}
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="mb-2 flex items-center justify-between text-sm">
                <label htmlFor="slider-panel" className="font-semibold text-slate-800">
                  Variabel <span className="math-expr italic text-sky-700">{pair.v1}</span> (Panel Surya)
                </label>
                <span className="math-expr font-semibold text-slate-900 tabular-nums">
                  {panelCount} unit
                </span>
              </div>
              <input
                id="slider-panel"
                type="range"
                min={1}
                max={6}
                step={1}
                value={panelCount}
                onChange={(e) => setPanelCount(Number(e.target.value))}
                className="w-full accent-sky-600 cursor-pointer"
              />
              <div className="mt-1 flex justify-between text-xs text-slate-500 tabular-nums">
                <span>1 unit</span>
                <span>6 unit</span>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="mb-2 flex items-center justify-between text-sm">
                <label htmlFor="slider-pipe" className="font-semibold text-slate-800">
                  Variabel <span className="math-expr italic text-emerald-700">{pair.v2}</span> (Pipa Hidroponik)
                </label>
                <span className="math-expr font-semibold text-slate-900 tabular-nums">
                  {pipeCount} pipa
                </span>
              </div>
              <input
                id="slider-pipe"
                type="range"
                min={1}
                max={8}
                step={1}
                value={pipeCount}
                onChange={(e) => setPipeCount(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
              <div className="mt-1 flex justify-between text-xs text-slate-500 tabular-nums">
                <span>1 pipa</span>
                <span>8 pipa</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Right Deck: Concept + Interactive Practice */}
      <aside className="space-y-5 lg:col-span-5">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-display text-base font-bold text-slate-900">
            Konsep Inti: Apa itu Variabel?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            <strong>Variabel</strong> (peubah) adalah lambang pengganti suatu bilangan yang nilainya belum
            diketahui atau dapat berubah-ubah. Variabel biasanya ditulis menggunakan huruf kecil seperti{' '}
            <span className="math-expr font-semibold text-sky-700">x, y, p, q, a, b</span>.
          </p>
        </div>

        {/* Activity 1: Spot the Variables */}
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="mb-2 flex items-center justify-between gap-2">
            <h3 className="font-display text-base font-bold text-slate-900">
              Latihan Cepat: Tandai Variabelnya
            </h3>
            {spotterSolved && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Tepat</span>
              </span>
            )}
          </div>
          <p className="mb-3 text-xs text-slate-600">
            Klik huruf yang merupakan variabel pada bentuk aljabar berikut:
          </p>

          <div className="flex flex-wrap items-center gap-1.5 rounded-lg bg-slate-50 p-3 math-expr text-lg font-semibold">
            {inspectTokens.map((tok) => {
              const selected = spottedTokens.includes(tok.id);
              const isRight = selected && tok.isVar;
              const isWrong = selected && !tok.isVar;
              return (
                <button
                  key={tok.id}
                  type="button"
                  onClick={() => handleSpotToken(tok.id)}
                  className={`min-h-10 min-w-9 rounded-md px-2.5 py-1 transition-colors ${
                    isRight
                      ? 'bg-emerald-600 text-white'
                      : isWrong
                      ? 'bg-rose-600 text-white'
                      : 'bg-white text-slate-900 border border-slate-200 hover:border-sky-400'
                  }`}
                >
                  {tok.text}
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-xs text-slate-600">
            {spotterSolved
              ? 'Benar! Huruf p dan q adalah variabel pada bentuk 4p + 7q - 12.'
              : spottedTokens.some((id) => !inspectTokens.find((t) => t.id === id)?.isVar)
              ? 'Hati-hati: angka dan tanda operasi bukan variabel. Pilih hurufnya saja.'
              : 'Pilih 2 huruf variabel di atas.'}
          </p>
        </div>

        {/* Activity 2: 3-Question Verification */}
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="font-display text-base font-bold text-slate-900">
              Uji Pemahaman Bagian 1
            </h3>
            <span className="text-xs font-medium text-slate-600 tabular-nums">
              {VARIABEL_QUIZ.filter((q) => answers[q.id] === q.correctIndex).length} / {VARIABEL_QUIZ.length} benar
            </span>
          </div>

          <div className="space-y-5">
            {VARIABEL_QUIZ.map((q, idx) => {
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
                  <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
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
                      <span>{isCorrect ? q.explanation : 'Belum tepat, coba periksa kembali pilihan lain.'}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {allQuizCorrect && (
            <div className="mt-5 flex items-center gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-3 text-xs font-semibold text-emerald-900">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
              <span>Bagian 1 (Variabel) selesai dan ditandai centang pada Beranda!</span>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}

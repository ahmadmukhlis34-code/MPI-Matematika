export type ModuleId = 'variabel' | 'koefisien' | 'konstanta' | 'suku';
export type ViewId = 'home' | ModuleId;

export type CompletionMap = Record<ModuleId, boolean>;

export interface ModuleMeta {
  id: ModuleId;
  order: number;
  title: string;
  subtitle: string;
  stemContext: string;
  summary: string;
  exampleExpr: string;
  highlightPart: string;
}

export const MODULES: ModuleMeta[] = [
  {
    id: 'variabel',
    order: 1,
    title: 'Variabel',
    subtitle: 'Simbol huruf untuk nilai yang dapat berubah',
    stemContext: 'Simulasi Panel Surya & Pipa Hidroponik',
    summary:
      'Memahami bagaimana besaran yang belum diketahui atau berubah-ubah dalam rancangan STEM dimodelkan dengan huruf.',
    exampleExpr: '4x + 3y + 15',
    highlightPart: 'x dan y',
  },
  {
    id: 'koefisien',
    order: 2,
    title: 'Koefisien',
    subtitle: 'Bilangan pengali di depan variabel',
    stemContext: 'Laboratorium Neraca Massa & Pengali Energi',
    summary:
      'Menyelidiki pengaruh bilangan pengali positif, negatif, dan koefisien tersembunyi 1 terhadap besaran variabel.',
    exampleExpr: '4x - y + 15',
    highlightPart: '4 dan -1',
  },
  {
    id: 'konstanta',
    order: 3,
    title: 'Konstanta',
    subtitle: 'Suku bilangan tetap tanpa variabel',
    stemContext: 'Simulasi Biaya Tetap & Ketinggian Awal Roket Air',
    summary:
      'Mengamati suku bilangan yang nilainya tetap terkunci meskipun nilai variabel berubah-ubah.',
    exampleExpr: '4x + 3y + 15',
    highlightPart: '+15',
  },
  {
    id: 'suku',
    order: 4,
    title: 'Suku',
    subtitle: 'Bagian bentuk aljabar, suku sejenis & tak sejenis',
    stemContext: 'Meja Sortir Komponen & Evaluasi Terpadu',
    summary:
      'Membedah ekspresi menjadi suku-suku bertanda, mengelompokkan suku sejenis, dan menyelesaikan tantangan STEM.',
    exampleExpr: '5x + 3y - 2x + 7',
    highlightPart: '5x, +3y, -2x, +7',
  },
];

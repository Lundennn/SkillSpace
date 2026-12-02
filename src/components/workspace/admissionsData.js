export const admissionsPrograms = [
  {
    id: 'itmo-ai', university: 'Университет ИТМО', name: 'Искусственный интеллект', code: '01.03.02',
    subjects: ['Математика', 'Информатика', 'Русский язык'], match: 94,
    reason: 'До +10 баллов за олимпиады', passing: 282, budget: 115, initialFavorite: true,
  },
  {
    id: 'hse-data', university: 'НИУ ВШЭ — Санкт-Петербург', name: 'Прикладной анализ данных', code: '01.03.02',
    subjects: ['Математика', 'Информатика', 'Русский язык'], match: 89,
    reason: 'До +10 баллов за портфолио', passing: 276, budget: 80,
  },
  {
    id: 'spbpu-engineering', university: 'СПбПУ Петра Великого', name: 'Программная инженерия', code: '09.03.04',
    subjects: ['Математика', 'Информатика', 'Русский язык'], match: 86,
    reason: 'ГТО и волонтёрство: до +7', passing: 261, budget: 132,
  },
  {
    id: 'spbu-math', university: 'СПбГУ', name: 'Математика и компьютерные науки', code: '02.03.01',
    subjects: ['Математика', 'Информатика', 'Русский язык'], match: 82,
    reason: 'Олимпиады: БВИ или 100 баллов', passing: 287, budget: 95,
  },
];

export const examForecast = 273;
export const additionalPoints = 15;

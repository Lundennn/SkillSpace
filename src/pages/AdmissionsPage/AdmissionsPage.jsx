import { useMemo, useState } from 'react';
import socialIcon from '../../assets/workspace/0cd11.png';
import searchIcon from '../../assets/portfolio/search.svg';
import chevronIcon from '../../assets/portfolio/chevron.svg';
import universityIcon from '../../assets/admissions/university.svg';
import { SiteFooter } from '../../components/layout/SiteFooter';
import { WorkspaceHeader } from '../../components/workspace/WorkspaceHeader';
import { demoProfile, readProfile, subjects as defaultSubjects } from '../../components/workspace/demoData';
import './AdmissionsPage.css';

const programs = [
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

const subjectOptions = ['Математика', 'Информатика', 'Русский язык'];
const scoreOptions = [250, 260, 270, 280, 290];

function ProgramCard({ program, favorite, onToggleFavorite }) {
  return (
    <article className="admission-program">
      <div className="admission-program__details">
        <div className="admission-program__heading">
          <span className="admission-program__icon"><img src={universityIcon} alt="" aria-hidden="true" /></span>
          <div className="admission-program__title">
            <p>{program.university}</p>
            <h2>{program.name}</h2>
            <span>{program.code} · Бакалавриат · Санкт-Петербург</span>
          </div>
        </div>
        <ul className="admission-program__subjects" aria-label="Предметы ЕГЭ">
          {program.subjects.map((subject) => <li key={subject}>{subject}</li>)}
        </ul>
      </div>

      <div className="admission-program__match">
        <p className="admission-program__section-label">Почему подходит</p>
        <div className="admission-program__score">
          <strong>{program.match}%</strong>
          <span>совпадение</span>
        </div>
        <div className="admission-program__progress" role="img" aria-label={`Совпадение ${program.match}%`}>
          <span style={{ width: `${program.match}%` }} />
        </div>
        <p className="admission-program__reason">{program.reason}</p>
      </div>

      <div className="admission-program__stats">
        <div className="admission-program__numbers">
          <div><strong>{program.passing}</strong><span>проходной</span></div>
          <div><strong>{program.budget}</strong><span>бюджетных</span></div>
        </div>
        <span className="admission-program__goal">Реалистичная цель</span>
        <button type="button" className={favorite ? 'is-favorite' : ''} aria-pressed={favorite} onClick={() => onToggleFavorite(program.id)}>
          {favorite ? 'В избранном' : 'Добавить в избранное'}
        </button>
      </div>
    </article>
  );
}

export function AdmissionsPage() {
  const [profile] = useState(() => readProfile() ?? demoProfile);
  const [query, setQuery] = useState('');
  const [maxPassing, setMaxPassing] = useState('all');
  const [subject, setSubject] = useState('all');
  const [favorites, setFavorites] = useState(() => new Set(programs.filter((item) => item.initialFavorite).map((item) => item.id)));
  const visibleSubjects = profile.subjects?.length ? profile.subjects : defaultSubjects;

  const filteredPrograms = useMemo(() => {
    const search = query.trim().toLocaleLowerCase('ru');
    return programs.filter((program) => {
      const matchesSearch = !search || `${program.university} ${program.name} ${program.code}`.toLocaleLowerCase('ru').includes(search);
      const matchesScore = maxPassing === 'all' || program.passing <= Number(maxPassing);
      const matchesSubject = subject === 'all' || program.subjects.includes(subject);
      return matchesSearch && matchesScore && matchesSubject;
    });
  }, [query, maxPassing, subject]);

  function resetFilters() {
    setQuery('');
    setMaxPassing('all');
    setSubject('all');
  }

  function toggleFavorite(id) {
    setFavorites((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div className="workspace-page admissions-page">
      <WorkspaceHeader profile={profile} page="admissions" />
      <main className="workspace-container workspace-main admissions-page__main">
        <section className="admissions-intro" aria-labelledby="admissions-title">
          <div className="admissions-intro__copy">
            <p className="workspace-eyebrow">Поступление</p>
            <h1 id="admissions-title">Куда можно поступить</h1>
            <p>Программы учитывают твои интересы, выбранные предметы ЕГЭ и достижения из портфолио.</p>
          </div>
          <div className="admissions-intro__metrics" aria-label="Твой прогноз">
            <div><strong>273</strong><span>прогноз ЕГЭ</span></div>
            <i aria-hidden="true" />
            <div><strong>+15</strong><span>доп. баллов</span></div>
          </div>
        </section>

        <section className="admissions-filters" aria-label="Фильтры программ">
          <label className="admissions-search">
            <span>Поиск</span>
            <span className="admissions-search__control">
              <img src={searchIcon} alt="" aria-hidden="true" />
              <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Вуз или специальность" />
            </span>
          </label>
          <label className="admissions-filter">
            <span>Проходной балл до</span>
            <span className="admissions-filter__select">
              <select value={maxPassing} onChange={(event) => setMaxPassing(event.target.value)}>
                <option value="all">Все</option>
                {scoreOptions.map((score) => <option value={score} key={score}>До {score} баллов</option>)}
              </select>
              <img src={chevronIcon} alt="" aria-hidden="true" />
            </span>
          </label>
          <label className="admissions-filter">
            <span>Предмет ЕГЭ</span>
            <span className="admissions-filter__select">
              <select value={subject} onChange={(event) => setSubject(event.target.value)}>
                <option value="all">Все предметы</option>
                {[...new Set([...visibleSubjects, ...subjectOptions])].map((item) => <option value={item} key={item}>{item}</option>)}
              </select>
              <img src={chevronIcon} alt="" aria-hidden="true" />
            </span>
          </label>
          <button className="admissions-reset" type="button" onClick={resetFilters}>Сбросить</button>
        </section>

        <section className="admissions-programs" aria-label="Подходящие программы" aria-live="polite">
          {filteredPrograms.length ? filteredPrograms.map((program) => (
            <ProgramCard key={program.id} program={program} favorite={favorites.has(program.id)} onToggleFavorite={toggleFavorite} />
          )) : (
            <p className="admissions-empty">Подходящих программ не найдено. Измени условия поиска.</p>
          )}
        </section>
      </main>
      <SiteFooter socialIcon={socialIcon} />
    </div>
  );
}

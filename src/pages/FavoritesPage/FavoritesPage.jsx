import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import socialIcon from '../../assets/workspace/0cd11.png';
import universityIcon from '../../assets/workspace/f65bf.svg';
import arrowIcon from '../../assets/workspace/524c8.svg';
import { SiteFooter } from '../../components/layout/SiteFooter';
import { WorkspaceHeader } from '../../components/workspace/WorkspaceHeader';
import { demoProfile, readProfile } from '../../components/workspace/demoData';
import { admissionsPrograms, additionalPoints, examForecast } from '../../components/workspace/admissionsData';
import { readFavoriteProgramIds, saveFavoriteProgramIds } from '../../components/workspace/favoritesStore';
import './FavoritesPage.css';

function FavoriteProgramCard({ program, onRemove }) {
  return (
    <article className="favorite-program">
      <div className="favorite-program__details">
        <div className="favorite-program__heading">
          <span className="favorite-program__icon"><img src={universityIcon} alt="" aria-hidden="true" /></span>
          <div className="favorite-program__title">
            <p>{program.university}</p>
            <h2>{program.name}</h2>
            <span>{program.code} · Санкт-Петербург</span>
          </div>
        </div>
        <ul className="favorite-program__subjects" aria-label="Предметы ЕГЭ">
          {program.subjects.map((subject) => <li key={subject}>{subject}</li>)}
        </ul>
      </div>

      <div className="favorite-program__match">
        <p>Шансы</p>
        <strong>{program.match}%</strong>
        <span>{program.reason}</span>
      </div>

      <div className="favorite-program__stats">
        <div className="favorite-program__passing">
          <strong>{program.passing}</strong>
          <span>проходной</span>
        </div>
        <p>{program.budget} бюджетных мест</p>
        <button type="button" onClick={() => onRemove(program.id)}>Удалить</button>
      </div>
    </article>
  );
}

function ForecastCard({ count }) {
  const total = examForecast + additionalPoints;
  const progress = Math.min(100, Math.round((total / 335) * 100));
  const remainder = count % 100;
  const lastDigit = count % 10;
  const countLabel = remainder >= 11 && remainder <= 14 ? 'программ'
    : lastDigit === 1 ? 'программа'
      : lastDigit >= 2 && lastDigit <= 4 ? 'программы' : 'программ';
  return (
    <section className="favorites-forecast" aria-label="Твой прогноз">
      <p>Твой прогноз</p>
      <div><strong>{total}</strong><span>с доп. баллами</span></div>
      <div className="favorites-forecast__progress" role="img" aria-label={`Прогноз ${progress}% от 335 баллов`}>
        <span style={{ width: `${progress}%` }} />
      </div>
      <small>{examForecast} баллов ЕГЭ + {additionalPoints} за достижения</small>
      <span className="favorites-forecast__count">{count} {countLabel} в списке</span>
    </section>
  );
}

export function FavoritesPage() {
  const [profile] = useState(() => readProfile() ?? demoProfile);
  const [favoriteIds, setFavoriteIds] = useState(readFavoriteProgramIds);

  useEffect(() => saveFavoriteProgramIds(favoriteIds), [favoriteIds]);

  const programs = useMemo(() => admissionsPrograms.filter((program) => favoriteIds.has(program.id)), [favoriteIds]);
  const comparison = useMemo(() => {
    if (!programs.length) return { averagePassing: '—', totalBudget: '—', bestMatch: '—' };
    return {
      averagePassing: Math.round(programs.reduce((sum, item) => sum + item.passing, 0) / programs.length),
      totalBudget: programs.reduce((sum, item) => sum + item.budget, 0),
      bestMatch: `${Math.max(...programs.map((item) => item.match))}%`,
    };
  }, [programs]);

  function removeProgram(id) {
    setFavoriteIds((current) => new Set([...current].filter((favoriteId) => favoriteId !== id)));
  }

  return (
    <div className="workspace-page favorites-page">
      <WorkspaceHeader profile={profile} page="favorites" />
      <main className="workspace-container workspace-main favorites-page__main">
        <section className="favorites-intro" aria-labelledby="favorites-title">
          <div>
            <p className="workspace-eyebrow">Мой список</p>
            <h1 id="favorites-title">Избранные программы</h1>
            <p>Сохранённые университеты и направления остаются здесь после перехода между страницами и перезагрузки.</p>
          </div>
          <Link className="favorites-intro__find" to="/admissions">
            Найти ещё программы <img src={arrowIcon} alt="" aria-hidden="true" />
          </Link>
        </section>

        <div className="favorites-layout">
          <section className="favorites-list" aria-label="Сохранённые программы" aria-live="polite">
            <div className="favorites-list__toolbar">
              <p>Сохранено: <strong>{programs.length}</strong></p>
              {programs.length > 0 && <button type="button" onClick={() => setFavoriteIds(new Set())}>Очистить список</button>}
            </div>
            {programs.length ? programs.map((program) => (
              <FavoriteProgramCard program={program} key={program.id} onRemove={removeProgram} />
            )) : (
              <div className="favorites-empty">
                <h2>Пока ничего не сохранено</h2>
                <p>Добавляй подходящие программы в избранное — здесь будет удобно сравнить их условия.</p>
                <Link to="/admissions">Перейти к программам</Link>
              </div>
            )}
          </section>

          <aside className="favorites-sidebar">
            <ForecastCard count={programs.length} />
            <section className="favorites-comparison" aria-label="Сравнение списка">
              <h2>Сравнение списка</h2>
              <dl>
                <div><dt>Средний проходной</dt><dd>{comparison.averagePassing}</dd></div>
                <div><dt>Бюджетных мест</dt><dd>{comparison.totalBudget}</dd></div>
                <div><dt>Лучшее совпадение</dt><dd>{comparison.bestMatch}</dd></div>
              </dl>
            </section>
          </aside>
        </div>
      </main>
      <SiteFooter socialIcon={socialIcon} />
    </div>
  );
}

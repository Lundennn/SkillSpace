import { useMemo, useState } from 'react';
import socialIcon from '../../assets/workspace/0cd11.png';
import searchIcon from '../../assets/portfolio/search.svg';
import chevronIcon from '../../assets/portfolio/chevron.svg';
import { SiteFooter } from '../../components/layout/SiteFooter';
import { WorkspaceHeader } from '../../components/workspace/WorkspaceHeader';
import { demoProfile, readProfile } from '../../components/workspace/demoData';
import './OpportunitiesPage.css';

const opportunities = [
  {
    id: 'data-olympiad', type: 'Мероприятие', activity: 'Олимпиада', format: 'Очно', area: 'IT и данные',
    title: 'Олимпиада по анализу данных', organizer: 'НИУ ВШЭ — Санкт-Петербург',
    details: '04 мая · Кантемировская, 3', benefit: 'До +10 баллов',
  },
  {
    id: 'python-course', type: 'Курс', activity: 'Интенсив', format: 'Онлайн', area: 'Программирование',
    title: 'Python для анализа данных', organizer: 'Яндекс Образование',
    details: '6 недель · старт 20 апреля', benefit: 'Сертификат',
  },
  {
    id: 'internship-case', type: 'Кейс', activity: 'Практика', format: 'Онлайн', area: 'Продукт',
    title: 'Сервис школьных стажировок', organizer: 'Траектория × VK',
    details: '60 минут · начальный', benefit: '+120 XP',
  },
  {
    id: 'cyber-garden', type: 'Мероприятие', activity: 'Хакатон', format: 'Очно', area: 'Безопасность',
    title: 'Cyber Garden Junior', organizer: 'ИТМО',
    details: '27 апреля · Кронверкский, 49', benefit: 'Диплом участника',
  },
  {
    id: 'product-design', type: 'Курс', activity: 'Курс', format: 'Онлайн', area: 'Дизайн',
    title: 'Основы продуктового дизайна', organizer: 'Школа дизайна НИУ ВШЭ',
    details: '8 занятий · бесплатно', benefit: 'Проект в портфолио',
  },
  {
    id: 'city-mobility', type: 'Кейс', activity: 'Кейс-чемпионат', format: 'Очно', area: 'Аналитика',
    title: 'Городская мобильность', organizer: 'Газпром нефть',
    details: '2 часа · командный', benefit: '+5 доп. баллов',
  },
];

const filterOptions = {
  type: [{ value: 'all', label: 'Все' }, ...['Мероприятие', 'Курс', 'Кейс'].map((value) => ({ value, label: value }))],
  area: [{ value: 'all', label: 'Все области' }, ...['IT и данные', 'Программирование', 'Продукт', 'Безопасность', 'Дизайн', 'Аналитика'].map((value) => ({ value, label: value }))],
  format: [{ value: 'all', label: 'Любой формат' }, ...['Очно', 'Онлайн'].map((value) => ({ value, label: value }))],
  activity: [{ value: 'all', label: 'Любой тип' }, ...['Олимпиада', 'Интенсив', 'Практика', 'Хакатон', 'Курс', 'Кейс-чемпионат'].map((value) => ({ value, label: value }))],
};

function SelectFilter({ label, value, options, onChange }) {
  return (
    <label className="opportunities-filter">
      <span>{label}</span>
      <span className="opportunities-filter__select">
        <select value={value} onChange={(event) => onChange(event.target.value)}>
          {options.map((option) => <option value={option.value} key={option.value}>{option.label}</option>)}
        </select>
        <img src={chevronIcon} alt="" aria-hidden="true" />
      </span>
    </label>
  );
}

function OpportunityCard({ item, saved, onToggleSave }) {
  return (
    <article className="opportunity-card">
      <div className="opportunity-card__topline">
        <span className={`opportunity-card__kind opportunity-card__kind--${item.type === 'Мероприятие' ? 'event' : item.type.toLowerCase()}`}>{item.type}</span>
        <span className="opportunity-card__format">{item.format} · {item.activity}</span>
      </div>
      <p className="opportunity-card__area">{item.area}</p>
      <h2>{item.title}</h2>
      <p className="opportunity-card__organizer">{item.organizer}</p>
      <p className="opportunity-card__details">
        <svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2.25" y="3.5" width="11.5" height="10" rx="1.5"/><path d="M5 2v3M11 2v3M2.5 6.5h11"/></svg>
        {item.details}
      </p>
      <div className="opportunity-card__footer">
        <span>{item.benefit}</span>
        <button type="button" aria-pressed={saved} onClick={() => onToggleSave(item.id)}>
          {saved ? 'В подборке' : 'В подборку'}
        </button>
      </div>
    </article>
  );
}

export function OpportunitiesPage() {
  const [profile] = useState(() => readProfile() ?? demoProfile);
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState({ type: 'all', area: 'all', format: 'all', activity: 'all' });
  const [savedIds, setSavedIds] = useState(() => new Set());

  const filteredOpportunities = useMemo(() => {
    const search = query.trim().toLocaleLowerCase('ru');
    return opportunities.filter((item) => {
      const matchesQuery = !search || `${item.title} ${item.organizer} ${item.area} ${item.activity}`.toLocaleLowerCase('ru').includes(search);
      return matchesQuery
        && (filters.type === 'all' || item.type === filters.type)
        && (filters.area === 'all' || item.area === filters.area)
        && (filters.format === 'all' || item.format === filters.format)
        && (filters.activity === 'all' || item.activity === filters.activity);
    });
  }, [query, filters]);

  function updateFilter(key, value) {
    setFilters((current) => ({ ...current, [key]: value }));
  }

  function resetFilters() {
    setQuery('');
    setFilters({ type: 'all', area: 'all', format: 'all', activity: 'all' });
  }

  function toggleSaved(id) {
    setSavedIds((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div className="workspace-page opportunities-page">
      <WorkspaceHeader profile={profile} page="opportunities" />
      <main className="workspace-container workspace-main opportunities-page__main">
        <section className="opportunities-intro" aria-labelledby="opportunities-title">
          <div className="opportunities-intro__copy">
            <p className="workspace-eyebrow">Каталог возможностей</p>
            <h1 id="opportunities-title">Найди следующий шаг</h1>
            <p>Мероприятия, практические кейсы и курсы, подобранные под твои интересы и предметы ЕГЭ.</p>
          </div>
          <aside className="opportunities-intro__recommendation">
            <span>Персональная подборка</span>
            <p>12 новых возможностей по направлениям IT и аналитика</p>
          </aside>
        </section>

        <section className="opportunities-filters" aria-label="Фильтры возможностей">
          <label className="opportunities-search">
            <span>Поиск</span>
            <span className="opportunities-search__control">
              <img src={searchIcon} alt="" aria-hidden="true" />
              <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Название, организатор или ключевое слово" />
            </span>
          </label>
          <SelectFilter label="Что ищем" value={filters.type} options={filterOptions.type} onChange={(value) => updateFilter('type', value)} />
          <SelectFilter label="Предметная область" value={filters.area} options={filterOptions.area} onChange={(value) => updateFilter('area', value)} />
          <SelectFilter label="Формат" value={filters.format} options={filterOptions.format} onChange={(value) => updateFilter('format', value)} />
          <SelectFilter label="Тип активности" value={filters.activity} options={filterOptions.activity} onChange={(value) => updateFilter('activity', value)} />
        </section>

        <div className="opportunities-results">
          <p>Найдено: <strong>{filteredOpportunities.length}</strong></p>
          <button type="button" onClick={resetFilters}>Сбросить фильтры</button>
        </div>

        <section className="opportunities-grid" aria-label="Список возможностей" aria-live="polite">
          {filteredOpportunities.length ? filteredOpportunities.map((item) => (
            <OpportunityCard item={item} key={item.id} saved={savedIds.has(item.id)} onToggleSave={toggleSaved} />
          )) : (
            <p className="opportunities-empty">Ничего не найдено. Попробуй изменить фильтры.</p>
          )}
        </section>
      </main>
      <SiteFooter socialIcon={socialIcon} />
    </div>
  );
}

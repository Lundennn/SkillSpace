import socialIcon from '../../assets/workspace/0cd11.png';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SiteFooter } from '../../components/layout/SiteFooter';
import { WorkspaceHeader } from '../../components/workspace/WorkspaceHeader';
import { ProfileCard } from '../../components/workspace/ProfileCard';
import { CaseSection } from '../../components/workspace/CaseSection';
import { DesignIcon } from '../../components/workspace/DesignIcon';
import { demoProfile, events, professions, readProfile } from '../../components/workspace/demoData';
import '../../components/workspace/Workspace.css';

function ProfessionSection() {
  const [selected, setSelected] = useState(0);
  const profession = professions[selected];
  return (
    <section className="profession-card" id="professions" aria-labelledby="professions-title">
      <div className="profession-card__heading">
        <div><p className="workspace-eyebrow">Выбор траектории</p><h2 id="professions-title">Примерь профессию</h2></div>
        <span>{String(selected + 1).padStart(2, '0')} / {String(professions.length).padStart(2, '0')}</span>
      </div>
      <div className="profession-tabs" role="tablist" aria-label="Профессии">
        {professions.map((item, index) => (
          <button type="button" key={item.name} id={`profession-tab-${index}`} role="tab"
            className={selected === index ? 'is-selected' : ''} aria-selected={selected === index}
            aria-controls="profession-panel" tabIndex={selected === index ? 0 : -1}
            onClick={() => setSelected(index)} onKeyDown={(event) => {
              const direction = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
              if (!direction && event.key !== 'Home' && event.key !== 'End') return;
              event.preventDefault();
              const next = event.key === 'Home' ? 0 : event.key === 'End' ? professions.length - 1
                : (index + direction + professions.length) % professions.length;
              setSelected(next);
              document.getElementById(`profession-tab-${next}`)?.focus();
            }}>
            <small>{String(index + 1).padStart(2, '0')}</small><strong>{item.name}</strong>
          </button>
        ))}
      </div>
      <div className="profession-details" id="profession-panel" role="tabpanel" aria-labelledby={`profession-tab-${selected}`}>
        <div>
          <p className="workspace-eyebrow">{profession.category}</p>
          <div className="profession-title"><h3>{profession.name}</h3>{selected === 0 && <span>92% match</span>}</div>
          <p className="profession-description">{profession.description}</p>
          <p className="workspace-field-label">Навыки после школы</p>
          <ul className="workspace-tags">{profession.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
        </div>
        <div className="profession-details__studies">
          <p className="workspace-field-label">Направления обучения</p>
          <ul>{profession.studies.map((study) => <li key={study}>{study}</li>)}</ul>
          <p className="workspace-field-label">Вузы в Санкт-Петербурге</p>
          <ul>{profession.universities.map((university) => <li key={university}>{university}</li>)}</ul>
          <p className="workspace-field-label">ЕГЭ</p>
          <p>{profession.exams}</p>
        </div>
      </div>
    </section>
  );
}

function CareerRating() {
  return (
    <aside className="career-rating" aria-label="Карьерный рейтинг">
      <div className="career-rating__top">
        <span className="career-rating__icon"><DesignIcon name="ratingLevel" /></span>
        <span className="career-rating__level">Уровень 04</span>
      </div>
      <p className="career-rating__label">Карьерный рейтинг</p>
      <div className="career-rating__score"><strong>1 240</strong><span>+180 за месяц</span></div>
      <div className="career-rating__progress" role="progressbar" aria-label="Прогресс до следующего уровня" aria-valuenow="68" aria-valuemin="0" aria-valuemax="100">
        <span />
      </div>
      <p className="career-rating__hint">260 баллов до следующего уровня</p>
    </aside>
  );
}

function AchievementSection() {
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [notice, setNotice] = useState('');

  function acceptFile(candidate) {
    if (!candidate) return;
    if (!/\.(pdf|docx|jpe?g|png)$/i.test(candidate.name)) {
      setFile(null);
      setNotice('Подойдут файлы PDF, DOCX, JPG или PNG.');
      if (inputRef.current) inputRef.current.value = '';
      return;
    }
    if (candidate.size > 20 * 1024 * 1024) {
      setFile(null);
      setNotice('Файл больше 20 МБ. Выберите файл меньшего размера.');
      if (inputRef.current) inputRef.current.value = '';
      return;
    }
    setFile(candidate);
    setNotice(`${candidate.name} выбран. Загрузка появится после подключения сервиса портфолио.`);
  }

  function handleDrop(event) {
    event.preventDefault();
    acceptFile(event.dataTransfer.files?.[0]);
  }

  return (
    <section className="achievement-panel" aria-labelledby="achievement-title">
      <div className="achievement-panel__copy">
        <p className="workspace-eyebrow">Портфолио</p>
        <h2 id="achievement-title">Добавьте достижения</h2>
        <p className="achievement-panel__description">Дипломы, сертификаты и проекты помогают точнее определить навыки и могут дать дополнительные баллы при поступлении.</p>
        <div className="achievement-panel__stats" aria-label="Статистика портфолио">
          <div><strong>04</strong><span>документов</span></div>
          <i aria-hidden="true" />
          <div><strong>+15</strong><span>возможных баллов</span></div>
        </div>
        <Link className="achievement-panel__link" to="/dashboard#portfolio">Открыть всё портфолио <DesignIcon name="portfolioArrow" /></Link>
      </div>
      <div className="achievement-panel__upload">
        <label className="achievement-upload" htmlFor="achievement-file" onDragOver={(event) => event.preventDefault()} onDrop={handleDrop}>
          <span className="achievement-upload__icon"><DesignIcon name="upload" /></span>
          <span className="achievement-upload__copy">
            <strong>{file ? file.name : 'Загрузить документ'}</strong>
            <span>PDF, DOCX, JPG или PNG · до 20 МБ</span>
            <span className="achievement-upload__prompt">Выбрать файлы или перетащить сюда</span>
          </span>
          <input ref={inputRef} id="achievement-file" type="file" accept=".pdf,.docx,.jpg,.jpeg,.png" onChange={(event) => acceptFile(event.target.files?.[0])} />
        </label>
        <p className="workspace-status achievement-panel__notice" role="status">{notice}</p>
      </div>
    </section>
  );
}

function EventsSection() {
  const [registered, setRegistered] = useState([]);
  return (
    <section className="workspace-section" id="events" aria-labelledby="events-title">
      <div className="workspace-section-heading">
        <div><p className="workspace-eyebrow">Рекомендации в городе</p><h2 id="events-title">События для твоей траектории</h2></div>
        <p>Университеты и компании Санкт-Петербурга приглашают школьников.</p>
      </div>
      <div className="event-list workspace-panel">
        {events.map((event, index) => {
          const active = registered.includes(event.id);
          return (
            <article className="event-row" key={event.id}>
              <div className={`event-date ${index === 1 ? 'event-date--lime' : ''}`}><strong>{event.day}</strong><small>{event.month}</small></div>
              <div className="event-info"><p>{event.organizer}</p><h3>{event.title}</h3>
                <span><DesignIcon name="location" />{event.location}</span>
              </div>
              <div className="event-benefit"><small>Польза</small><p>{event.benefit}</p></div>
              <button type="button" className="workspace-button workspace-button--outline" aria-pressed={active}
                onClick={() => setRegistered(active ? registered.filter((id) => id !== event.id) : [...registered, event.id])}>
                {active ? 'Вы записаны' : 'Записаться'}
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function PortfolioSection() {
  const [expanded, setExpanded] = useState(false);
  return (
    <section className="portfolio-banner" id="portfolio" aria-labelledby="portfolio-title">
      <div>
        <p className="workspace-eyebrow">Моё портфолио</p>
        <h2 id="portfolio-title">Достижения, которые работают на поступление.</h2>
        <p>Собирай сертификаты, кейсы и результаты олимпиад в одном месте.</p>
        <button className="workspace-button workspace-button--dark" type="button" aria-expanded={expanded}
          aria-controls="portfolio-details" onClick={() => setExpanded(!expanded)}>
          {expanded ? 'Скрыть портфолио' : 'Открыть портфолио'} <DesignIcon name="darkArrow" />
        </button>
      </div>
      <div className="portfolio-stats">
        {[
          ['Посещено', '03', 'мероприятия'],
          ['Получено', '02', 'сертификата'],
          ['К поступлению', '+15', 'баллов'],
        ].map(([title, number, label]) => (
          <div key={title}><small>{title}</small><strong>{number}</strong><span>{label}</span></div>
        ))}
      </div>
      {expanded && <div className="portfolio-details" id="portfolio-details">
        <h3>Мероприятия</h3>
        <ul>{events.map((event) => <li key={event.id}>{event.title}</li>)}</ul>
        <p>Сертификаты и баллы показаны на демонстрационных данных.</p>
      </div>}
    </section>
  );
}

export function DashboardPage({ profileOnly = false }) {
  const [profile] = useState(() => readProfile() ?? demoProfile);
  const { hash, pathname } = useLocation();
  const names = profile.fullName.trim().split(/\s+/);
  const firstName = names.length > 2 ? names[1] : names[0];

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    else window.scrollTo(0, 0);
  }, [hash, pathname]);

  return (
    <div className={`workspace-page ${profileOnly ? 'workspace-page--profile' : ''}`}>
      <WorkspaceHeader profile={profile} />
      <main className="workspace-container workspace-main">
        {!profileOnly && <div className="workspace-hero-grid">
          <section className="workspace-welcome">
            <p className="workspace-eyebrow">Личный кабинет / весна 2026</p>
            <h1>Привет, {firstName}.<br /><em>Куда двигаемся дальше?</em></h1>
            <p>Твой профиль заполнен на 82%. Уточни интересы и реши новый кейс — рекомендации станут ещё точнее.</p>
            <div className="workspace-welcome__actions">
              <Link className="workspace-button workspace-button--lime" to="/dashboard#professions">Выбрать профессию <DesignIcon name="arrow" /></Link>
              <Link className="workspace-button workspace-button--outline" to="/dashboard#cases">Открыть кейсы</Link>
            </div>
          </section>
          <CareerRating />
        </div>}
        {profileOnly ? <ProfileCard profile={profile} expanded /> : (
          <div className="workspace-overview"><ProfileCard profile={profile} /><ProfessionSection /></div>
        )}
        {!profileOnly && <AchievementSection />}
        <CaseSection />
        {!profileOnly && <><EventsSection /><PortfolioSection /></>}
      </main>
      {profileOnly ? <SiteFooter socialIcon={socialIcon} /> : (
        <footer className="workspace-dashboard-footer">
          <div className="workspace-container workspace-dashboard-footer__inner">
            <span>Траектория / личный кабинет</span>
            <Link to="/login">Выйти из профиля</Link>
          </div>
        </footer>
      )}
    </div>
  );
}

import { useMemo, useRef, useState } from 'react';
import socialIcon from '../../assets/workspace/0cd11.png';
import addDocumentIcon from '../../assets/portfolio/add-document.svg';
import searchIcon from '../../assets/portfolio/search.svg';
import chevronIcon from '../../assets/portfolio/chevron.svg';
import documentIcon from '../../assets/portfolio/document.svg';
import { SiteFooter } from '../../components/layout/SiteFooter';
import { WorkspaceHeader } from '../../components/workspace/WorkspaceHeader';
import { demoProfile, readProfile } from '../../components/workspace/demoData';
import './PortfolioPage.css';

const startingDocuments = [
  {
    id: 'informatics-diploma',
    title: 'Диплом олимпиады по информатике',
    details: 'Региональный этап · 15.03.2026',
    type: 'Диплом',
    area: 'Информатика',
    skills: ['Алгоритмы', 'Python'],
    status: 'Проверен',
    file: 'diploma-informatics.pdf',
  },
  {
    id: 'python-certificate',
    title: 'Сертификат курса по Python',
    details: 'Яндекс Лицей · 02.02.2026',
    type: 'Сертификат',
    area: 'Программирование',
    skills: ['Python', 'ООП'],
    status: 'Проверен',
    file: 'python-certificate.pdf',
  },
  {
    id: 'smart-route',
    title: 'Проект «Умный маршрут»',
    details: 'Хакатон ИТМО · 18.12.2025',
    type: 'Проект',
    area: 'Аналитика',
    skills: ['Анализ данных', 'Командная работа'],
    status: 'На анализе',
    file: 'smart-route.zip',
  },
  {
    id: 'volunteer-award',
    title: 'Грамота волонтёра',
    details: 'Добро.рф · 10.11.2025',
    type: 'Грамота',
    area: 'Общественная деятельность',
    skills: ['Коммуникация'],
    status: 'Проверен',
    file: 'volunteer.jpg',
  },
];

const documentTypes = ['Диплом', 'Сертификат', 'Проект', 'Грамота', 'Документ'];
const subjectAreas = ['Информатика', 'Программирование', 'Аналитика', 'Общественная деятельность', 'Не указано'];

function MetricCard({ value, label, highlighted = false }) {
  return (
    <article className={`portfolio-metric ${highlighted ? 'portfolio-metric--highlighted' : ''}`}>
      <strong>{value}</strong>
      <span>{label}</span>
    </article>
  );
}

function FilterSelect({ label, value, options, onChange }) {
  return (
    <label className="portfolio-filter-select">
      <span>{label}</span>
      <span className="portfolio-select-control">
        <select value={value} onChange={(event) => onChange(event.target.value)}>
          {options.map((option) => <option value={option.value} key={option.value}>{option.label}</option>)}
        </select>
        <img src={chevronIcon} alt="" aria-hidden="true" />
      </span>
    </label>
  );
}

function DocumentRow({ item, onOpen }) {
  return (
    <div className="portfolio-document" role="row">
      <div className="portfolio-document__main" role="cell">
        <span className="portfolio-document__icon"><img src={documentIcon} alt="" aria-hidden="true" /></span>
        <span className="portfolio-document__title">
          <strong>{item.title}</strong>
          <small>{item.details}</small>
        </span>
      </div>
      <div className="portfolio-document__type" role="cell">
        <span>{item.type}</span>
        <small>{item.area}</small>
      </div>
      <ul className="portfolio-document__skills" role="cell" aria-label="Навыки">
        {item.skills.map((skill) => <li key={skill}>{skill}</li>)}
      </ul>
      <div className="portfolio-document__status" role="cell">
        <span className={`portfolio-status ${item.status === 'На анализе' ? 'portfolio-status--review' : ''}`}>
          {item.status}
        </span>
      </div>
      <div className="portfolio-document__file" role="cell">
        <button type="button" title={`Открыть файл ${item.file}`} onClick={() => onOpen(item.file)}>{item.file}</button>
      </div>
    </div>
  );
}

export function PortfolioPage() {
  const [profile] = useState(() => readProfile() ?? demoProfile);
  const fileInputRef = useRef(null);
  const [documents, setDocuments] = useState(startingDocuments);
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [areaFilter, setAreaFilter] = useState('all');
  const [notice, setNotice] = useState('');

  const filteredDocuments = useMemo(() => {
    const search = query.trim().toLocaleLowerCase('ru');
    return documents.filter((item) => {
      const matchesSearch = !search || `${item.title} ${item.details} ${item.file}`.toLocaleLowerCase('ru').includes(search);
      const matchesType = typeFilter === 'all' || item.type === typeFilter;
      const matchesArea = areaFilter === 'all' || item.area === areaFilter;
      return matchesSearch && matchesType && matchesArea;
    });
  }, [documents, query, typeFilter, areaFilter]);

  function addDocument(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const isSupported = /\.(pdf|docx|jpe?g|png|zip)$/i.test(file.name);
    if (!isSupported) {
      setNotice('Выберите файл PDF, DOCX, JPG, PNG или ZIP.');
    } else if (file.size > 20 * 1024 * 1024) {
      setNotice('Файл превышает ограничение 20 МБ.');
    } else {
      setDocuments((current) => [{
        id: `local-${Date.now()}`,
        title: file.name,
        details: 'Добавлено сейчас',
        type: 'Документ',
        area: 'Не указано',
        skills: [],
        status: 'Ожидает проверки',
        file: file.name,
      }, ...current]);
      setNotice(`${file.name} добавлен в демонстрационный список. Синхронизация пока недоступна.`);
      setTypeFilter('all');
      setAreaFilter('all');
      setQuery('');
    }
    event.target.value = '';
  }

  function handleOpenFile(file) {
    setNotice(`Предпросмотр «${file}» станет доступен после подключения файлового сервиса.`);
  }

  return (
    <div className="workspace-page portfolio-page">
      <WorkspaceHeader profile={profile} page="portfolio" />
      <main className="workspace-container workspace-main portfolio-page__main">
        <section className="portfolio-intro" aria-labelledby="portfolio-page-title">
          <div className="portfolio-intro__copy">
            <p className="workspace-eyebrow">Цифровое портфолио</p>
            <h1 id="portfolio-page-title">Все достижения в одном месте</h1>
            <p>Документы подтверждают навыки, усиливают профиль и помогают учитывать дополнительные баллы при поступлении.</p>
          </div>
          <button className="portfolio-intro__add" type="button" onClick={() => fileInputRef.current?.click()}>
            <img src={addDocumentIcon} alt="" aria-hidden="true" />
            Добавить документы
          </button>
          <input ref={fileInputRef} className="portfolio-file-input" type="file" accept=".pdf,.docx,.jpg,.jpeg,.png,.zip" onChange={addDocument} />
        </section>

        <section className="portfolio-metrics" aria-label="Статистика портфолио">
          <MetricCard value={String(documents.length).padStart(2, '0')} label="Документов" />
          <MetricCard value="03" label="Подтверждено" />
          <MetricCard value="08" label="Навыков найдено" />
          <MetricCard value="+15" label="Доп. баллов" highlighted />
        </section>

        <section className="portfolio-filters" aria-label="Фильтры документов">
          <label className="portfolio-search">
            <span>Поиск</span>
            <span className="portfolio-search__control">
              <img src={searchIcon} alt="" aria-hidden="true" />
              <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Название документа или организатор" />
            </span>
          </label>
          <FilterSelect label="Тип документа" value={typeFilter} onChange={setTypeFilter}
            options={[{ value: 'all', label: 'Все типы' }, ...documentTypes.map((value) => ({ value, label: value }))]} />
          <FilterSelect label="Предметная область" value={areaFilter} onChange={setAreaFilter}
            options={[{ value: 'all', label: 'Все области' }, ...subjectAreas.map((value) => ({ value, label: value }))]} />
          <p className="portfolio-filters__count">Показано {filteredDocuments.length} из {documents.length}</p>
        </section>

        <section className="portfolio-documents" role="table" aria-label="Документы портфолио">
          <div className="portfolio-documents__head" role="row">
            <span role="columnheader">Документ</span>
            <span role="columnheader">Тип и область</span>
            <span role="columnheader">Навыки</span>
            <span role="columnheader">Статус</span>
            <span role="columnheader">Файл</span>
          </div>
          {filteredDocuments.length ? filteredDocuments.map((item) => (
            <DocumentRow item={item} key={item.id} onOpen={handleOpenFile} />
          )) : (
            <p className="portfolio-documents__empty" role="row">По заданным фильтрам документы не найдены.</p>
          )}
          <p className="portfolio-notice" role="status">{notice}</p>
        </section>
      </main>
      <SiteFooter socialIcon={socialIcon} />
    </div>
  );
}

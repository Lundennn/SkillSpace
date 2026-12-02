import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { WorkspaceBrand } from '../../components/workspace/WorkspaceHeader';
import { DesignIcon } from '../../components/workspace/DesignIcon';
import { readProfile } from '../../components/workspace/demoData';
import './OnboardingPage.css';

const examSubjects = [
  'Русский язык', 'Профильная математика', 'Информатика', 'Физика', 'Обществознание',
  'Химия', 'Биология', 'История', 'Литература', 'Иностранный язык',
];
const interestDirections = [
  { id: 'development', title: 'Разработка', description: 'Приложения, сайты, сервисы', icon: 'development', selectedIcon: 'developmentSelected' },
  { id: 'analytics', title: 'Аналитика', description: 'Данные, исследования, метрики', icon: 'analytics' },
  { id: 'security', title: 'Безопасность', description: 'Защита систем и данных', icon: 'security' },
  { id: 'design', title: 'Дизайн', description: 'Продукты и интерфейсы', icon: 'design' },
  { id: 'management', title: 'Управление', description: 'Команды и продукты', icon: 'management', selectedIcon: 'managementSelected' },
  { id: 'science', title: 'Наука', description: 'Исследования и технологии', icon: 'science' },
];

const steps = [
  ['Основные данные', 'ФИО и возраст'],
  ['Учёба', 'Статус и учебное заведение'],
  ['Интересы', 'Предметы и направления'],
];
const emptyEducation = { institution: '', level: '', year: '', specialty: '' };

function EducationSelect({ label, value, onChange, options, id }) {
  return (
    <label className="onboarding-select" htmlFor={id}>
      <span>{label}</span>
      <select aria-label={label} id={id} value={value} onChange={onChange} required>
        <option value="">Выберите</option>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    </label>
  );
}

export function OnboardingPage() {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const [profile, setProfile] = useState(() => readProfile() ?? {
    fullName: '', age: '', role: 'school', subjects: [], interests: [],
    school: { ...emptyEducation }, student: { ...emptyEducation },
  });
  const [storageError, setStorageError] = useState('');
  const step = params.get('step') === 'interests' ? 3 : params.get('step') === 'education' ? 2 : 1;
  const school = profile.role === 'school';
  const education = profile[profile.role];
  const validBasics = profile.fullName.trim().split(/\s+/).length >= 2 &&
    Number.isInteger(Number(profile.age)) && Number(profile.age) >= 14 && Number(profile.age) <= 120;
  const validEducation = education.institution.trim() && education.level && education.year;
  const validInterests = profile.subjects.length >= 2 && profile.interests.length >= 1;
  const year = new Date().getFullYear();

  function updateEducation(field, value) {
    setProfile({ ...profile, [profile.role]: { ...education, [field]: value } });
  }

  function toggleSelection(field, value) {
    setProfile((current) => ({
      ...current,
      [field]: current[field].includes(value)
        ? current[field].filter((item) => item !== value)
        : [...current[field], value],
    }));
  }

  function submit(event) {
    event.preventDefault();
    if (step === 1) {
      if (validBasics) setParams({ step: 'education' });
      return;
    }
    if (!validBasics) {
      setParams({});
      return;
    }
    if (!validEducation) {
      setParams({ step: 'education' });
      return;
    }
    if (step === 2) {
      setParams({ step: 'interests' });
      return;
    }
    if (!validInterests) return;
    try {
      sessionStorage.setItem('skillspace.profile', JSON.stringify(profile));
      navigate('/dashboard');
    } catch {
      setStorageError('Не удалось сохранить данные в этом браузере. Разрешите локальное хранение и повторите.');
    }
  }

  return (
    <div className="onboarding-page">
      <header className="onboarding-header">
        <WorkspaceBrand onboarding={step === 1} />
        <div className="onboarding-progress">
          <ol aria-label="Шаги настройки">
            {steps.map(([title], index) => (
              <li key={title} className={index + 1 === step ? 'is-current' : index + 1 < step ? 'is-complete' : ''}
                aria-current={index + 1 === step ? 'step' : undefined}>
                {index + 1 < step ? <DesignIcon name="check" /> : String(index + 1).padStart(2, '0')}
              </li>
            ))}
          </ol>
          <span>Шаг {step} из 3</span>
        </div>
      </header>
      <main className="onboarding-main">
        <aside className="onboarding-sidebar">
          <div>
            <p className="workspace-eyebrow">Обязательная настройка</p>
            <h1>Расскажите<br />{' '}<em>немного о себе.</em></h1>
            <p className="onboarding-description">Ответы помогут подобрать профессии, вузы, кейсы и мероприятия именно под вашу ситуацию.</p>
          </div>
          <ol className="onboarding-steps">
            {steps.map(([title, description], index) => (
              <li key={title} className={index + 1 === step ? 'is-current' : ''}>
                <span className={index + 1 <= step ? 'is-complete' : ''}>{String(index + 1).padStart(2, '0')}</span>
                <div><strong>{title}</strong><small>{description}</small></div>
              </li>
            ))}
          </ol>
        </aside>
        <section className="onboarding-section" aria-labelledby="onboarding-title">
          <form className="onboarding-form" onSubmit={submit}>
            <p className="workspace-eyebrow">{step === 1 ? 'Знакомство' : step === 2 ? 'Текущий статус' : 'Персональные рекомендации'}</p>
            <h2 id="onboarding-title">{step === 1 ? 'Как к вам обращаться?' : step === 2 ? 'Где вы учитесь?' : 'Что планируете сдавать?'}</h2>
            <p className="onboarding-description">{step === 1
              ? 'Укажите настоящие данные — они будут использоваться в профиле и сертификатах.'
              : step === 2 ? 'Выберите вариант — набор вопросов изменится автоматически.'
                : 'Выберите минимум два предмета ЕГЭ и хотя бы одно интересующее направление.'}</p>
            {step === 1 ? (
              <div className="onboarding-fields">
                <Input id="full-name" label="Фамилия, имя и отчество" placeholder="Например, Александр Сергеевич Крылов"
                  value={profile.fullName} onChange={(event) => setProfile({ ...profile, fullName: event.target.value })}
                  autoComplete="name" maxLength={200} required />
                <div className="onboarding-age">
                  <Input id="age" label="Возраст" type="number" min={14} max={120} step={1} placeholder="16"
                    value={profile.age} onChange={(event) => setProfile({ ...profile, age: event.target.value })} required
                    aria-describedby="age-hint" />
                  <p id="age-hint">Минимальный возраст для самостоятельного использования сервиса — 14 лет.</p>
                </div>
              </div>
            ) : step === 2 ? (
              <div className="onboarding-fields">
                <div className="onboarding-roles" role="group" aria-label="Статус учёбы">
                  {[
                    ['school', 'Я школьник', 'Учусь в 8–11 классе и выбираю, куда поступать', 'school', 'schoolInactive'],
                    ['student', 'Я студент', 'Уже учусь в колледже или университете', 'studentActive', 'student'],
                  ].map(([role, title, description, activeIcon, inactiveIcon]) => (
                    <button type="button" key={role} aria-pressed={profile.role === role}
                      className={`onboarding-role ${profile.role === role ? 'is-selected' : ''}`}
                      onClick={() => setProfile({ ...profile, role })}>
                      <span className="onboarding-role__icon"><DesignIcon name={profile.role === role ? activeIcon : inactiveIcon} /></span>
                      <span><strong>{title}</strong><small>{description}</small></span>
                    </button>
                  ))}
                </div>
                <div className="onboarding-education">
                  <Input id="institution" label={school ? 'Школа' : 'Учебное заведение'}
                    placeholder={school ? 'Название или номер школы' : 'Колледж или университет'}
                    value={education.institution} onChange={(event) => updateEducation('institution', event.target.value)} required maxLength={200} />
                  <div className="onboarding-education__row">
                    <EducationSelect id="education-level" label={school ? 'Класс' : 'Курс'} value={education.level}
                      onChange={(event) => updateEducation('level', event.target.value)}
                      options={school ? ['8', '9', '10', '11'] : ['1', '2', '3', '4', '5', '6']} />
                    <EducationSelect id="graduation-year" label="Год окончания" value={education.year}
                      onChange={(event) => updateEducation('year', event.target.value)}
                      options={Array.from({ length: 9 }, (_, index) => String(year + index))} />
                  </div>
                  <Input id="specialty" label={school ? 'Профиль класса — необязательно' : 'Специальность — необязательно'}
                    placeholder={school ? 'Например, физико-математический' : 'Например, программная инженерия'}
                    value={education.specialty} onChange={(event) => updateEducation('specialty', event.target.value)} maxLength={200} />
                </div>
              </div>
            ) : (
              <div className="onboarding-interest-fields">
                <section className="onboarding-choice-section" aria-labelledby="exam-subjects-title">
                  <div className="onboarding-choice-heading">
                    <h3 id="exam-subjects-title">Предметы ЕГЭ</h3>
                    <span>Выбрано: {profile.subjects.length}</span>
                  </div>
                  <div className="onboarding-subjects" role="group" aria-label="Предметы ЕГЭ">
                    {examSubjects.map((subject) => {
                      const selected = profile.subjects.includes(subject);
                      return (
                        <button
                          key={subject}
                          type="button"
                          className={`onboarding-subject${selected ? ' is-selected' : ''}`}
                          aria-pressed={selected}
                          onClick={() => toggleSelection('subjects', subject)}
                        >
                          {selected && <DesignIcon name="check" />}{subject}
                        </button>
                      );
                    })}
                  </div>
                </section>

                <section className="onboarding-choice-section" aria-labelledby="interest-directions-title">
                  <div className="onboarding-choice-heading">
                    <h3 id="interest-directions-title">Интересующие направления</h3>
                    <span>Можно выбрать несколько</span>
                  </div>
                  <div className="onboarding-interest-grid" role="group" aria-label="Интересующие направления">
                    {interestDirections.map((direction) => {
                      const selected = profile.interests.includes(direction.title);
                      return (
                        <button
                          key={direction.id}
                          type="button"
                          className={`onboarding-interest${selected ? ' is-selected' : ''}`}
                          aria-pressed={selected}
                          onClick={() => toggleSelection('interests', direction.title)}
                        >
                          <span className="onboarding-interest__icon">
                            <DesignIcon name={selected && direction.selectedIcon ? direction.selectedIcon : direction.icon} />
                          </span>
                          <strong>{direction.title}</strong>
                          <small>{direction.description}</small>
                        </button>
                      );
                    })}
                  </div>
                </section>
              </div>
            )}
            {storageError && <p role="alert" className="form-error-text">{storageError}</p>}
            <div className={`onboarding-controls ${step === 1 ? 'onboarding-controls--first' : ''}`}>
              {step > 1 && <button type="button" className="onboarding-back" onClick={() => setParams(step === 3 ? { step: 'education' } : {})}><DesignIcon name="back" />Назад</button>}
              <Button type="submit" fullWidth={false} disabled={step === 1 ? !validBasics : step === 2 ? !validEducation : !validInterests}>
                {step === 3 ? 'Сохранить и продолжить' : 'Продолжить'} <DesignIcon name={step === 3 ? 'check' : 'darkArrow'} />
              </Button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}

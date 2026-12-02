import { Link } from 'react-router-dom';
import backIcon from '../../assets/errors/back.svg';
import brandMark from '../../assets/errors/brand-mark.svg';
import illustration404 from '../../assets/errors/illustration-404.png';
import illustration500 from '../../assets/errors/illustration-500.png';
import './ErrorPage.css';

const errorContent = {
  404: {
    description: 'Страница не найдена',
    illustration: illustration404,
    illustrationClass: 'error-page__illustration--404',
  },
  500: {
    description: 'Внутренняя ошибка сервера',
    illustration: illustration500,
    illustrationClass: 'error-page__illustration--500',
  },
};

export function ErrorPage({ status = 404 }) {
  const code = status === 500 ? 500 : 404;
  const content = errorContent[code];

  return (
    <main className={`error-page error-page--${code}`}>
      <header className="error-page__header">
        <div className="error-page__header-inner">
          <Link className="error-page__brand" to="/" aria-label="СкиллСпейс — главная">
            <span className="error-page__brand-icon"><img src={brandMark} alt="" /></span>
            <span><b>Скилл</b><strong>Спейс</strong></span>
          </Link>
          <Link className="error-page__register" to="/register">
            <img src={backIcon} alt="" />
            <span>К регистрации</span>
          </Link>
        </div>
      </header>

      <section className="error-page__stage" aria-labelledby={`error-title-${code}`}>
        <img
          className={`error-page__illustration ${content.illustrationClass}`}
          src={content.illustration}
          alt=""
          aria-hidden="true"
        />
        <article className="error-page__card">
          <h1 id={`error-title-${code}`} className="error-page__heading">Ошибка</h1>
          <p className="error-page__code" aria-label={`Ошибка ${code}`}>{code}</p>
          <p className="error-page__description">{content.description}</p>
        </article>
      </section>
    </main>
  );
}

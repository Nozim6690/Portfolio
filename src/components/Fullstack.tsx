import './Fullstack.css';

interface Project {
  title: string;
  situation: string;
  task: string;
  action: string;
  result: string;
  technologies: string[];
  features?: string[];
  links?: { label: string; url: string }[];
}

const projects: Project[] = [
  {
    title: 'Shop Portfolio - Полнофункциональный магазин',
    situation: 'Требовалось создать современный e-commerce проект с полным функционалом для демонстрации навыков full-stack разработки.',
    task: 'Разработать полнофункциональный интернет-магазин с фронтенд-частью на React и бэкенд-частью на Django, включая систему регистрации, аутентификации и управления товарами.',
    action: 'Создал адаптивный фронтенд на React с TypeScript и Tailwind CSS, развёрнутый на Vercel. Разработал REST API бэкенд на Django с система управления пользователями и товарами. Реализовал систему email-регистрации с SMTP интеграцией. Подключил SQLite для хранения данных. Настроил CORS и развернул на Render.',
    result: 'Готовый к использованию e-commerce проект с полным функционалом. Фронтенд доступен на Vercel, бэкенд задеплоен на Render. Демонстрирует навыки работы с современным стеком технологий и DevOps практиками.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Django', 'Python', 'SQLite', 'REST API', 'SMTP', 'Vite'],
    features: ['Адаптивный дизайн', 'Система регистрации с email', 'REST API', 'Управление товарами', 'CORS', 'Production Deploy'],
    links: [
      { label: 'GitHub Frontend', url: 'https://github.com/N1ler4/Shop_portfilio_frontent' },
      { label: 'GitHub Backend', url: 'https://github.com/N1ler4/Shop_portfilio_backend' },
      { label: 'Demo Frontend', url: 'https://shop-portfilio-frontent.vercel.app/' },
      { label: 'Demo Backend', url: 'https://shop-portfilio-backend.onrender.com/' },
    ],
  },
  {
    title: 'CRM-система для управления проектами',
    situation: 'IT-компания нуждалась во внутренней системе для управления проектами, задачами и командой с интеграцией существующих инструментов.',
    task: 'Создать кастомную CRM с канбан-досками, трекингом времени, отчётами и интеграцией с GitHub, Slack и календарём.',
    action: 'Разработал SPA на React с drag-and-drop интерфейсом. Реализовал GraphQL API на Django с Celery для фоновых задач. Настроил OAuth 2.0 аутентификацию. Интегрировал внешние сервисы через webhooks. Создал систему ролей и прав доступа.',
    result: 'Система используется командой из 50+ человек. Сокращение времени на административные задачи на 40%. Автоматизирована отчётность.',
    technologies: ['React', 'GraphQL', 'Django', 'PostgreSQL', 'Celery', 'OAuth 2.0'],
    features: ['Kanban-доски', 'Time-tracking', 'Автоматизированные отчёты'],
    links: [
      { label: 'GitHub', url: 'https://github.com/yourusername/crm-system' },
    ],
  },
  {
    title: 'Платформа онлайн-обучения',
    situation: 'Образовательный стартап запускал платформу курсов с видео-контентом, интерактивными заданиями и прогрессом обучения.',
    task: 'Разработать LMS с поддержкой видео-стриминга, тестов, сертификатов и аналитики прогресса студентов.',
    action: 'Создал адаптивный интерфейс на React с видеоплеером HLS. Реализовал REST API на FastAPI. Настроил CDN для видео-контента. Разработал систему автоматической проверки заданий. Интегрировал генерацию PDF-сертификатов.',
    result: 'Платформа обслуживает 5 000+ активных пользователей. Среднее время на платформе — 45 минут в день. Completion rate курсов — 68%.',
    technologies: ['React', 'FastAPI', 'MySQL', 'AWS S3', 'HLS', 'WebRTC'],
    features: ['Адаптивный стриминг', 'Автопроверка заданий', 'Генерация сертификатов'],
    links: [
      { label: 'GitHub', url: 'https://github.com/yourusername/learning-platform' },
      { label: 'Demo', url: 'https://edu.example.com' },
    ],
  },
];

export default function Fullstack() {
  return (
    <section id="fullstack" className="fullstack section">
      <div className="container">
        <div className="section-header">
          <div className="section-icon section-icon--fullstack">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="16 18 22 12 16 6" />
              <polyline points="8 6 2 12 8 18" />
            </svg>
          </div>
          <h2 className="section-title">Full-stack Development</h2>
          <p className="section-subtitle">
            Разрабатываю комплексные веб-приложения от пользовательского интерфейса
            до серверной логики и баз данных. Применяю современные паттерны и инструменты
            для создания масштабируемых и поддерживаемых решений.
          </p>
        </div>

        <div className="fullstack__skills">
          <div className="fullstack__skill-group">
            <h4>Frontend</h4>
            <p>React, TypeScript, Redux, Next.js, адаптивная вёрстка, оптимизация производительности</p>
          </div>
          <div className="fullstack__skill-group">
            <h4>Backend</h4>
            <p>Python, FastAPI, Django, Node.js, REST/GraphQL API, асинхронная обработка</p>
          </div>
          <div className="fullstack__skill-group">
            <h4>Databases</h4>
            <p>PostgreSQL, MySQL, MongoDB, Redis, проектирование схем, оптимизация запросов</p>
          </div>
        </div>

        <h3 className="fullstack__projects-title">Проекты</h3>

        <div className="fullstack__projects">
          {projects.map((project, index) => (
            <article key={index} className="project-card project-card--fullstack">
              <div className="project-card__header">
                <span className="project-card__number project-card__number--fullstack">0{index + 1}</span>
                <h4 className="project-card__title">{project.title}</h4>
              </div>

              <div className="project-card__star">
                <div className="project-card__star-item project-card__star-item--fullstack">
                  <span className="project-card__star-label project-card__star-label--fullstack">Situation</span>
                  <p>{project.situation}</p>
                </div>
                <div className="project-card__star-item project-card__star-item--fullstack">
                  <span className="project-card__star-label project-card__star-label--fullstack">Task</span>
                  <p>{project.task}</p>
                </div>
                <div className="project-card__star-item project-card__star-item--fullstack">
                  <span className="project-card__star-label project-card__star-label--fullstack">Action</span>
                  <p>{project.action}</p>
                </div>
                <div className="project-card__star-item project-card__star-item--fullstack">
                  <span className="project-card__star-label project-card__star-label--fullstack">Result</span>
                  <p>{project.result}</p>
                </div>
              </div>

              {project.features && (
                <div className="project-card__features">
                  {project.features.map((feature, i) => (
                    <span key={i} className="project-card__feature">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      {feature}
                    </span>
                  ))}
                </div>
              )}

              <div className="project-card__footer">
                <div className="project-card__technologies">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tag tag--fullstack">{tech}</span>
                  ))}
                </div>
                {project.links && (
                  <div className="project-card__links">
                    {project.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-card__link project-card__link--fullstack"
                      >
                        {link.label}
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                          <polyline points="15 3 21 3 21 9" />
                          <line x1="10" y1="14" x2="21" y2="3" />
                        </svg>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import './DataScience.css';

interface Project {
  title: string;
  situation: string;
  task: string;
  action: string;
  result: string;
  technologies: string[];
  metrics?: string[];
  links?: { label: string; url: string }[];
}

const projects: Project[] = [
  {
    title: 'Система видеоаналитики с YOLO и SAM',
    situation: 'Предприятию требовалась интеллектуальная система видеонаблюдения для автоматического распознавания объектов и событий в реальном времени с возможностью точной сегментации.',
    task: 'Разработать полноценную систему видеоаналитики с детекцией, трекингом и сегментацией объектов, интегрированную с бэкендом для хранения и анализа данных.',
    action: 'Реализовал систему на базе YOLOv8/YOLOv11 для детекции и SAM (Segment Anything Model) для точной сегментации. Настроил подключение IP-камер через RTSP/ONVIF. Разработал бэкенд на FastAPI для обработки видеопотоков, хранения событий в PostgreSQL и REST API для интеграции с внешними системами.',
    result: 'Система обрабатывает до 16 камер одновременно в реальном времени. Точность детекции 95%+. Полная интеграция с существующей инфраструктурой через API.',
    technologies: ['Python', 'YOLOv8', 'SAM', 'OpenCV', 'FastAPI', 'PostgreSQL', 'Docker'],
    metrics: ['mAP: 0.95', 'FPS: 25+', '16 потоков'],
    links: [
      { label: 'GitHub', url: 'https://github.com/yourusername/video-analytics' },
    ],
  },
  {
    title: 'Интеллектуальная система подсчёта и трекинга',
    situation: 'Розничная сеть нуждалась в автоматизированной системе подсчёта посетителей и анализа их поведения для оптимизации работы торговых точек.',
    task: 'Создать систему на базе компьютерного зрения для трекинга людей, подсчёта, анализа траекторий движения и формирования тепловых карт.',
    action: 'Интегрировал YOLO для детекции людей с DeepSORT/ByteTrack для трекинга. Реализовал алгоритмы пересечения линий для точного подсчёта. Разработал модуль генерации тепловых карт и дашборд для визуализации статистики. Написал бэкенд для агрегации данных с множества камер.',
    result: 'Точность подсчёта 98%+. Система развёрнута на 50+ торговых точках. Предоставляет детальную аналитику в реальном времени.',
    technologies: ['Python', 'YOLO', 'DeepSORT', 'OpenCV', 'FastAPI', 'React', 'PostgreSQL'],
    metrics: ['Accuracy: 98%', '50+ локаций', 'Real-time'],
    links: [
      { label: 'GitHub', url: 'https://github.com/yourusername/people-tracking' },
    ],
  },
  {
    title: 'Система автоматической сегментации SAM3',
    situation: 'Медицинское учреждение требовало точной сегментации объектов на изображениях для автоматизации процесса разметки и анализа медицинских снимков.',
    task: 'Внедрить и адаптировать модель SAM3 для специфических задач сегментации с разработкой API для интеграции в существующий workflow.',
    action: 'Развернул SAM3 (Segment Anything Model 3) с кастомизацией под специфические данные. Реализовал пайплайн автоматической и полуавтоматической сегментации. Разработал бэкенд на FastAPI с очередью задач для обработки пакетов изображений. Интегрировал с веб-интерфейсом для интерактивной работы.',
    result: 'Скорость разметки увеличена в 10 раз. Качество сегментации соответствует экспертной разметке (IoU > 0.92). Полностью интегрировано в рабочий процесс.',
    technologies: ['Python', 'SAM3', 'PyTorch', 'FastAPI', 'Celery', 'Redis', 'Docker'],
    metrics: ['IoU: 0.92+', '10x ускорение', 'Batch processing'],
    links: [
      { label: 'GitHub', url: 'https://github.com/yourusername/sam-segmentation' },
    ],
  },
];

export default function DataScience() {
  return (
    <section id="datascience" className="datascience section">
      <div className="container">
        <div className="section-header">
          <div className="section-icon section-icon--ds">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
              <polyline points="7.5 4.21 12 6.81 16.5 4.21" />
              <polyline points="7.5 19.79 7.5 14.6 3 12" />
              <polyline points="21 12 16.5 14.6 16.5 19.79" />
              <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
              <line x1="12" y1="22.08" x2="12" y2="12" />
            </svg>
          </div>
          <h2 className="section-title">Data Science & Machine Learning</h2>
          <p className="section-subtitle">
            Специализируюсь на компьютерном зрении, видеоаналитике и интеграции ML-решений
            с бэкендом. Полный цикл разработки: от подключения камер и обработки видеопотоков
            до развёртывания production-ready систем с API.
          </p>
        </div>

        <div className="datascience__skills">
          <div className="datascience__skill-group">
            <h4>Computer Vision</h4>
            <p>YOLO (v8/v11), SAM/SAM3, детекция, сегментация, трекинг объектов, OpenCV</p>
          </div>
          <div className="datascience__skill-group">
            <h4>Работа с камерами</h4>
            <p>Подключение IP-камер (RTSP/ONVIF), обработка видеопотоков в реальном времени, многопоточность</p>
          </div>
          <div className="datascience__skill-group">
            <h4>Backend интеграция</h4>
            <p>Разработка API для ML-систем, FastAPI/Django, очереди задач, развёртывание в production</p>
          </div>
        </div>

        <h3 className="datascience__projects-title">Проекты</h3>

        <div className="datascience__projects">
          {projects.map((project, index) => (
            <article key={index} className="project-card">
              <div className="project-card__header">
                <span className="project-card__number">0{index + 1}</span>
                <h4 className="project-card__title">{project.title}</h4>
              </div>

              <div className="project-card__star">
                <div className="project-card__star-item">
                  <span className="project-card__star-label">Situation</span>
                  <p>{project.situation}</p>
                </div>
                <div className="project-card__star-item">
                  <span className="project-card__star-label">Task</span>
                  <p>{project.task}</p>
                </div>
                <div className="project-card__star-item">
                  <span className="project-card__star-label">Action</span>
                  <p>{project.action}</p>
                </div>
                <div className="project-card__star-item">
                  <span className="project-card__star-label">Result</span>
                  <p>{project.result}</p>
                </div>
              </div>

              {project.metrics && (
                <div className="project-card__metrics">
                  {project.metrics.map((metric, i) => (
                    <span key={i} className="project-card__metric">{metric}</span>
                  ))}
                </div>
              )}

              <div className="project-card__footer">
                <div className="project-card__technologies">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tag tag--ds">{tech}</span>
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
                        className="project-card__link"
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

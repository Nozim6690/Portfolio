import './DevOps.css';

interface Project {
  title: string;
  situation: string;
  task: string;
  action: string;
  result: string;
  technologies: string[];
  impact?: string[];
}

const projects: Project[] = [
  {
    title: 'CI/CD Pipeline для микросервисной архитектуры',
    situation: 'Команда из 15 разработчиков работала над 12 микросервисами. Релизы происходили раз в две недели с ручным деплоем, что приводило к частым ошибкам и длительным простоям.',
    task: 'Автоматизировать процесс сборки, тестирования и деплоя для всех сервисов с минимальным временем простоя.',
    action: 'Спроектировал и реализовал CI/CD пайплайн на GitHub Actions. Настроил автоматическую сборку Docker-образов с многоэтапной сборкой. Реализовал стратегию Blue-Green deployment в Kubernetes. Интегрировал автоматические тесты, линтеры и security-сканирование. Настроил автоматический откат при ошибках.',
    result: 'Время от коммита до продакшена сократилось с 2 недель до 30 минут. Количество инцидентов при деплое снизилось на 85%. Команда перешла к непрерывной доставке.',
    technologies: ['GitHub Actions', 'Docker', 'Kubernetes', 'Helm', 'ArgoCD', 'SonarQube'],
    impact: ['Deploy time: 2 weeks → 30 min', 'Incidents: -85%', 'Release frequency: 10x'],
  },
  {
    title: 'Инфраструктура как код для облачной платформы',
    situation: 'Стартап разворачивал инфраструктуру в AWS вручную через консоль. Отсутствовала документация, сложно было воспроизвести окружение и контролировать затраты.',
    task: 'Перевести всю инфраструктуру на IaC, обеспечить версионирование, возможность быстрого восстановления и оптимизацию затрат.',
    action: 'Разработал модульную инфраструктуру на Terraform с переиспользуемыми модулями. Настроил multi-environment workflow (dev, staging, prod). Реализовал автоматизированный provisioning серверов через Ansible. Настроил мониторинг с Prometheus и Grafana. Внедрил политики автомасштабирования.',
    result: 'Время создания нового окружения сократилось с 2 дней до 15 минут. Облачные затраты снизились на 35% благодаря оптимизации ресурсов. Полное восстановление после сбоя — менее 10 минут.',
    technologies: ['Terraform', 'AWS', 'Ansible', 'Prometheus', 'Grafana', 'Linux'],
    impact: ['Environment setup: 2 days → 15 min', 'Cloud costs: -35%', 'Recovery time: < 10 min'],
  },
];

export default function DevOps() {
  return (
    <section id="devops" className="devops section">
      <div className="container">
        <div className="section-header">
          <div className="section-icon section-icon--devops">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
          </div>
          <h2 className="section-title">DevOps & Cloud</h2>
          <p className="section-subtitle">
            Обеспечиваю надёжную инфраструктуру, автоматизацию процессов разработки
            и непрерывную доставку. Работаю с облачными платформами, контейнеризацией
            и инструментами мониторинга.
          </p>
        </div>

        <div className="devops__skills">
          <div className="devops__skill-group">
            <h4>CI/CD & Automation</h4>
            <p>GitHub Actions, GitLab CI, Jenkins, автоматизация тестирования, деплой стратегии</p>
          </div>
          <div className="devops__skill-group">
            <h4>Containers & Orchestration</h4>
            <p>Docker, Kubernetes, Helm, Docker Compose, оптимизация образов</p>
          </div>
          <div className="devops__skill-group">
            <h4>Cloud & IaC</h4>
            <p>AWS, GCP, Azure, Terraform, Ansible, CloudFormation</p>
          </div>
          <div className="devops__skill-group">
            <h4>Monitoring & Observability</h4>
            <p>Prometheus, Grafana, ELK Stack, логирование, алертинг</p>
          </div>
        </div>

        <h3 className="devops__projects-title">Проекты</h3>

        <div className="devops__projects">
          {projects.map((project, index) => (
            <article key={index} className="project-card project-card--devops">
              <div className="project-card__header">
                <span className="project-card__number project-card__number--devops">0{index + 1}</span>
                <h4 className="project-card__title">{project.title}</h4>
              </div>

              <div className="project-card__star">
                <div className="project-card__star-item project-card__star-item--devops">
                  <span className="project-card__star-label project-card__star-label--devops">Situation</span>
                  <p>{project.situation}</p>
                </div>
                <div className="project-card__star-item project-card__star-item--devops">
                  <span className="project-card__star-label project-card__star-label--devops">Task</span>
                  <p>{project.task}</p>
                </div>
                <div className="project-card__star-item project-card__star-item--devops">
                  <span className="project-card__star-label project-card__star-label--devops">Action</span>
                  <p>{project.action}</p>
                </div>
                <div className="project-card__star-item project-card__star-item--devops">
                  <span className="project-card__star-label project-card__star-label--devops">Result</span>
                  <p>{project.result}</p>
                </div>
              </div>

              {project.impact && (
                <div className="project-card__impact">
                  <h5 className="project-card__impact-title">Ключевые показатели</h5>
                  <div className="project-card__impact-items">
                    {project.impact.map((item, i) => (
                      <span key={i} className="project-card__impact-item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                          <polyline points="17 6 23 6 23 12" />
                        </svg>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="project-card__footer">
                <div className="project-card__technologies">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tag tag--devops">{tech}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="devops__tools">
          <h3 className="devops__tools-title">Инструменты и технологии</h3>
          <div className="devops__tools-grid">
            <div className="devops__tool-category">
              <h5>Version Control</h5>
              <span>Git, GitHub, GitLab</span>
            </div>
            <div className="devops__tool-category">
              <h5>Containers</h5>
              <span>Docker, Podman, containerd</span>
            </div>
            <div className="devops__tool-category">
              <h5>Orchestration</h5>
              <span>Kubernetes, Docker Swarm</span>
            </div>
            <div className="devops__tool-category">
              <h5>CI/CD</h5>
              <span>GitHub Actions, GitLab CI, Jenkins</span>
            </div>
            <div className="devops__tool-category">
              <h5>IaC</h5>
              <span>Terraform, Ansible, Pulumi</span>
            </div>
            <div className="devops__tool-category">
              <h5>Cloud</h5>
              <span>AWS, GCP, Azure</span>
            </div>
            <div className="devops__tool-category">
              <h5>Monitoring</h5>
              <span>Prometheus, Grafana, Datadog</span>
            </div>
            <div className="devops__tool-category">
              <h5>OS</h5>
              <span>Linux, Ubuntu, CentOS</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

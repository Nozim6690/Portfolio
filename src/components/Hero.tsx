import './Hero.css';

export default function Hero() {
  const skills = [
    { name: 'Data Science & ML', color: 'ds' },
    { name: 'Full-stack Development', color: 'fullstack' },
    { name: 'DevOps & Cloud', color: 'devops' },
  ];

  const contacts = [
    {
      name: 'GitHub',
      url: 'https://github.com/N1ler4',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
      ),
    },
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/nozim-bakhtiyorov-2504b23a7',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
        </svg>
      ),
    },
    {
      name: 'Telegram',
      url: 'https://t.me/NoZiM6690',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
        </svg>
      ),
    },
    {
      name: 'Email',
      url: 'mailto:bahtiyorov.nozim@gmail.com',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      ),
    },
  ];

  return (
    <section id="hero" className="hero">
      <div className="hero__background">
        <div className="hero__gradient"></div>
        <div className="hero__grid"></div>
      </div>

      <div className="container hero__container">
        <div className="hero__content">
          <div className="hero__badge">
            <span className="hero__badge-dot"></span>
            Открыт к новым возможностям
          </div>

          <h1 className="hero__title">
            <span className="hero__greeting">Добро пожаловать</span>
            <span className="hero__name gradient-text">Baxtiyorov Nozim</span>
          </h1>

          <p className="hero__description">
            Специализируюсь на разработке интеллектуальных систем и веб-приложений.
            Объединяю экспертизу в области машинного обучения, современной веб-разработки
            и DevOps-практик для создания комплексных технологических решений.
          </p>

          <div className="hero__skills">
            {skills.map((skill) => (
              <span key={skill.name} className={`tag tag--${skill.color}`}>
                {skill.name}
              </span>
            ))}
          </div>

          <div className="hero__contacts">
            {contacts.map((contact) => (
              <a
                key={contact.name}
                href={contact.url}
                className="hero__contact-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={contact.name}
              >
                {contact.icon}
                <span>{contact.name}</span>
              </a>
            ))}
          </div>

          <div className="hero__cta">
            <button
              className="btn btn-primary"
              onClick={() => document.getElementById('datascience')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Посмотреть проекты
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
            <a href="#contacts" className="btn btn-outline">
              Связаться со мной
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__code-block">
            <div className="hero__code-header">
              <span className="hero__code-dot hero__code-dot--red"></span>
              <span className="hero__code-dot hero__code-dot--yellow"></span>
              <span className="hero__code-dot hero__code-dot--green"></span>
              <span className="hero__code-filename">portfolio.py</span>
            </div>
            <pre className="hero__code-content">
              <code>
{`class Developer:
    def __init__(self):
        self.skills = {
            "ml": ["TensorFlow", "PyTorch"],
            "web": ["React", "FastAPI"],
            "devops": ["Docker", "K8s"]
        }

    def create_solution(self, problem):
        return self.analyze(problem)
               .design()
               .implement()
               .deploy()`}
              </code>
            </pre>
          </div>
        </div>
      </div>

      <div className="hero__scroll-indicator">
        <span>Листайте вниз</span>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="12" y1="5" x2="12" y2="19" />
          <polyline points="19 12 12 19 5 12" />
        </svg>
      </div>
    </section>
  );
}

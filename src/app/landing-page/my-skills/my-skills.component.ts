import { Component, HostListener, OnInit } from '@angular/core';
import { TranslatePipe } from '../../../app/translate.pipe';
import { LanguageService } from '../../../app/language.service';

interface Skill {
  name: string;
  icon: string;
  description: {
    de: string;
    en: string;
  };
}

@Component({
  selector: 'app-my-skills',
  standalone: true,
  imports: [TranslatePipe],
  templateUrl: './my-skills.component.html',
  styleUrls: ['./my-skills.component.scss'],
})
export class MySkillsComponent implements OnInit {
  ellipseSrc: string = '';
  currentLang: 'de' | 'en' = 'en';
  selectedSkill: Skill | null = null;

  skills: Skill[] = [
    // Frontend
    {
      name: 'HTML',
      icon: '/img/icons/Icon-HTML.svg',
      description: {
        de: 'Auszeichnungssprache zur semantischen Strukturierung von Webseiten und Webanwendungen.',
        en: 'Markup language used to semantically structure web pages and web applications.',
      },
    },
    {
      name: 'CSS',
      icon: '/img/icons/Icon-CSS.svg',
      description: {
        de: 'Stylesheet-Sprache für Layout, Farben, Animationen und responsives Design.',
        en: 'Stylesheet language for layouts, colors, animations, and responsive design.',
      },
    },
    {
      name: 'JavaScript',
      icon: '/img/icons/Icon-Javascript.svg',
      description: {
        de: 'Programmiersprache des Webs für interaktive Benutzeroberflächen und dynamische Logik.',
        en: 'The programming language of the web for interactive UIs and dynamic logic.',
      },
    },
    {
      name: 'Angular',
      icon: '/img/icons/Icon-Angular.svg',
      description: {
        de: 'TypeScript-basiertes Frontend-Framework für skalierbare Single-Page-Applications.',
        en: 'TypeScript-based frontend framework for scalable single-page applications.',
      },
    },
    {
      name: 'TypeScript',
      icon: '/img/icons/Icon-Typescript.svg',
      description: {
        de: 'Typisierte Erweiterung von JavaScript für wartbaren und fehlerresistenten Code.',
        en: 'Strongly typed superset of JavaScript for maintainable and reliable code.',
      },
    },

    {
      name: 'SCSS',
      icon: '/img/icons/Icon-SCSS.svg',
      description: {
        de: 'CSS-Präprozessor mit Variablen, Nesting und Mixins für sauberes, modulares Styling.',
        en: 'CSS preprocessor adding variables, nesting, and mixins for clean, modular styling.',
      },
    },
    {
      name: 'Django',
      icon: '/img/icons/Icon-Django.svg',
      description: {
        de: 'Leistungsstarkes Python-Webframework für sichere und schnell entwickelte Backends.',
        en: 'High-level Python web framework for secure and rapid backend development.',
      },
    },
    {
      name: 'Python',
      icon: '/img/icons/Icon-Python.svg',
      description: {
        de: 'Vielseitige, gut lesbare Programmiersprache für Backend-Entwicklung, Automatisierung und APIs.',
        en: 'Versatile, readable programming language for backend development, automation, and APIs.',
      },
    },
    {
      name: 'SQL',
      icon: '/img/icons/Icon-SQL.svg',
      description: {
        de: 'Abfragesprache zum Erstellen, Verwalten und Auswerten relationaler Datenbanken.',
        en: 'Query language for creating, managing, and querying relational databases.',
      },
    },
    {
      name: 'PostgreSQL',
      icon: '/img/icons/Icon-PostgreSQL.svg',
      description: {
        de: 'Leistungsstarkes, objektrelationales Open-Source-Datenbanksystem.',
        en: 'Powerful, open-source object-relational database system.',
      },
    },
    {
      name: 'Postman',
      icon: '/img/icons/Icon-Postman.svg',
      description: {
        de: 'API-Plattform zum Entwickeln, Testen und Dokumentieren von REST-Schnittstellen.',
        en: 'API platform for developing, testing, and documenting RESTful endpoints.',
      },
    },
    {
      name: 'Docker',
      icon: '/img/icons/Icon-Docker.svg',
      description: {
        de: 'Container-Plattform, mit der Anwendungen isoliert und überall identisch ausgeführt werden.',
        en: 'Container platform that packages applications to run consistently in any environment.',
      },
    },
    {
      name: 'Firebase',
      icon: '/img/icons/Icon-Firebase.svg',
      description: {
        de: 'Backend-Plattform von Google für Echtzeitdatenbanken, Authentifizierung und Hosting.',
        en: 'Google backend platform for real-time databases, authentication, and hosting.',
      },
    },
    {
      name: 'PHP',
      icon: '/img/icons/Icon-PHP.svg',
      description: {
        de: 'Serverseitige Skriptsprache für dynamische Webanwendungen, APIs und Backend-Logik.',
        en: 'Server-side scripting language for dynamic web applications, APIs, and backend logic.',
      },
    },
    {
      name: 'Git',
      icon: '/img/icons/Icon-GIT.svg',
      description: {
        de: 'Verteiltes Versionskontrollsystem zur Nachverfolgung von Änderungen und Teamarbeit.',
        en: 'Distributed version control system for tracking changes and collaborating in teams.',
      },
    },

    {
      name: 'GitHub',
      icon: '/img/icons/Icon-GitHub.svg',
      description: {
        de: 'Plattform für Git-Repositories, Code-Reviews, Issues und automatisierte Workflows.',
        en: 'Platform for hosting Git repositories, code reviews, issue tracking, and automated workflows.',
      },
    },

    {
      name: 'Scrum',
      icon: '/img/icons/Icon-Scrum.svg',
      description: {
        de: 'Agiles Framework für iterative Softwareentwicklung in kurzen Sprints.',
        en: 'Agile framework for iterative software development in short sprints.',
      },
    },
    {
      name: 'REST-API',
      icon: '/img/icons/Icon-Api.svg',
      description: {
        de: 'Architekturstil für die standardisierte Kommunikation zwischen Frontend und Backend über HTTP.',
        en: 'Architectural style for standardized communication between frontend and backend over HTTP.',
      },
    },

    {
      name: 'Material Design',
      icon: '/img/icons/Icon-Material-Design.svg',
      description: {
        de: 'Designsystem von Google für konsistente, moderne und zugängliche UI-Komponenten.',
        en: 'Google design system for consistent, modern, and accessible UI components.',
      },
    },
    {
      name: 'RxJS',
      icon: '/img/icons/Icon-RxJs.svg',
      description: {
        de: 'Bibliothek für reaktive Programmierung mit Observables zur Verarbeitung asynchroner Datenströme.',
        en: 'Library for reactive programming using Observables to handle asynchronous data streams.',
      },
    },

    // Backend & Datenbanken

    {
      name: 'DRF',
      icon: '/img/icons/Icon-DRF.svg',
      description: {
        de: 'Django REST Framework – Toolkit zum Erstellen professioneller RESTful APIs mit Django.',
        en: 'Django REST Framework – toolkit for building robust RESTful APIs with Django.',
      },
    },

    {
      name: 'Redis',
      icon: '/img/icons/Icon-Redis.svg',
      description: {
        de: 'Schneller In-Memory-Datenspeicher für Caching, Sessions und Message-Queues.',
        en: 'Fast in-memory data store used for caching, sessions, and message queues.',
      },
    },

    // DevOps, Tools & Methodik

    {
      name: 'Linux',
      icon: '/img/icons/Icon-Linux.svg',
      description: {
        de: 'Stabiles Open-Source-Betriebssystem als Standard für Server, Cloud und Entwicklung.',
        en: 'Reliable open-source operating system widely used for servers, cloud, and development.',
      },
    },
    {
      name: 'Shell Scripting',
      icon: '/img/icons/Icon-Shell-Scripting.svg',
      description: {
        de: 'Automatisierung von System-, Build- und Deployment-Aufgaben über die Kommandozeile.',
        en: 'Automating system, build, and deployment tasks via command-line scripts.',
      },
    },
    {
      name: 'Cloud',
      icon: '/img/icons/Icon-Cloud.svg',
      description: {
        de: 'Bereitstellung und Betrieb skalierbarer Anwendungen und Server-Infrastrukturen im Netz.',
        en: 'Deploying and operating scalable applications and server infrastructure in the cloud.',
      },
    },
    {
      name: 'CI/CD',
      icon: '/img/icons/Icon-CD.svg',
      description: {
        de: 'Automatisierte Pipelines für kontinuierliches Testen, Bauen und Ausliefern von Software.',
        en: 'Automated pipelines for continuous testing, building, and deploying software.',
      },
    },
    {
      name: 'Heroku',
      icon: '/img/icons/Icon-Heroku.svg',
      description: {
        de: 'Cloud-Plattform (PaaS) für unkompliziertes Deployment und Hosting von Web-Apps.',
        en: 'Cloud platform (PaaS) for straightforward deployment and hosting of web apps.',
      },
    },
    {
      name: 'YAML',
      icon: '/img/icons/Icon-YAML.svg',
      description: {
        de: 'Menschenlesbares Datenformat für Konfigurationsdateien wie Docker Compose und CI/CD.',
        en: 'Human-readable data format used for configuration files like Docker Compose and CI/CD.',
      },
    },
  ];

  constructor(private languageService: LanguageService) {}

  ngOnInit(): void {
    this.currentLang = this.languageService.getCurrentLanguage() as 'de' | 'en';
    this.updateEllipse(); // Setzt Bild beim Start

    // Reagiert auf Sprachwechsel aus anderen Komponenten
    this.languageService.currentLanguage$.subscribe((lang) => {
      this.currentLang = lang as 'de' | 'en';
      this.updateEllipse(); // Bild aktualisieren bei Sprachwechsel
    });
  }

  openModal(skill: Skill): void {
    this.selectedSkill = skill;
  }

  closeModal(): void {
    this.selectedSkill = null;
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    this.closeModal();
  }

  ellipseEnter() {
    this.updateEllipse(true); // Hover = true
  }

  ellipseLeave() {
    this.updateEllipse(false); // Hover = false
  }

  updateEllipse(isHovered: boolean = false) {
    if (this.currentLang === 'de') {
      this.ellipseSrc = isHovered
        ? 'img/my skills/Ellipse hover deutsch.png'
        : 'img/my skills/Ellipse deutsch.png';
    } else {
      this.ellipseSrc = isHovered
        ? 'img/my skills/Ellipse hover.png'
        : 'img/my skills/Ellipse english.png';
    }
  }
}

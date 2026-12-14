import { Component, OnInit } from '@angular/core';
import { TranslatePipe } from '../../../app/translate.pipe';
import { LanguageService } from '../../../app/language.service';

interface Skill {
  name: string;
  icon: string;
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

  skills: Skill[] = [
    // Frontend

    { name: 'HTML', icon: '/img/icons/Icon-HTML.svg' },
    { name: 'CSS', icon: '/img/icons/Icon-CSS.svg' },
    { name: 'JavaScript', icon: '/img/icons/Icon-Javasript.svg' },
    { name: 'Angular', icon: '/img/icons/Icon-Angular.svg' },
    { name: 'TypeScript', icon: '/img/icons/Icon-Typescript.svg' },
    { name: 'Firebase', icon: '/img/icons/Icon-Firebase.svg' },
    { name: 'SCSS', icon: '/img/icons/Icon-SCSS.svg' },
    { name: 'Git', icon: '/img/icons/Icon-GIT.svg' },
    { name: 'Scrum', icon: '/img/icons/Icon-Scrum.svg' },
    { name: 'REST-API', icon: '/img/icons/Icon-Api.svg' },

    { name: 'Material Design', icon: '/img/icons/Icon-Material-Design.svg' },
    { name: 'RxJS', icon: '/img/icons/Icon-RxJs.svg' },

    // Backend & Datenbanken
    { name: 'Python', icon: '/img/icons/Icon-Python.svg' },
    { name: 'Django', icon: '/img/icons/Icon-Django.svg' },
    { name: 'DRF', icon: '/img/icons/Icon-DRF.svg' },
    { name: 'Flask', icon: '/img/icons/Icon-Flask.svg' },

    { name: 'PostgreSQL', icon: '/img/icons/Icon-PostgreSQL.svg' },
    { name: 'SQL', icon: '/img/icons/Icon-SQL.svg' },
    { name: 'Redis', icon: '/img/icons/Icon-Redis.svg' },

    // DevOps, Tools & Methodik
    { name: 'Docker', icon: '/img/icons/Icon-Docker.svg' },

    { name: 'Linux', icon: '/img/icons/Icon-Linux.svg' },
    { name: 'Shell Scripting', icon: '/img/icons/Icon-Shell-Scripting.svg' },
    { name: 'Cloud', icon: '/img/icons/Icon-Cloud.svg' },
    { name: 'CI/CD', icon: '/img/icons/Icon-CD.svg' },
    { name: 'Heroku', icon: '/img/icons/Icon-Heroku.svg' },
    { name: 'YAML', icon: '/img/icons/Icon-YAML.svg' },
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

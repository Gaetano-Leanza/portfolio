import { Component } from '@angular/core';
import { TranslatePipe } from '../../../app/translate.pipe';

interface TechIcon {
  name: string;
  src: string;
}

interface Project {
  id: number;
  name: string;
  image: string;
  tech: string;
  techIcons: TechIcon[];
  duration: string;
  isGroupProject: boolean;
  githubUrl: string;
  localUrl: string;
  texts: {
    about: string;
    organise: string;
    experience?: string;
  };
}

@Component({
  selector: 'app-my-projects',
  standalone: true,
  imports: [TranslatePipe],
  templateUrl: './my-projects.component.html',
  styleUrls: ['./my-projects.component.scss'],
})
export class MyProjectsComponent {
  selectedProject = 1;

  projects: Project[] = [
    {
      id: 1,
      name: 'El Pollo Loco',
      image: 'img/my project section/El_Pollo_Locco.jpeg',
      tech: 'HTML, CSS, JavaScript',
      techIcons: [
        { name: 'HTML', src: 'img/icons/Icon-HTML.svg' },
        { name: 'CSS', src: 'img/icons/Icon-CSS.svg' },
        { name: 'JavaScript', src: 'img/icons/Icon-Javascript.svg' },
      ],
      duration: 'duration2',
      isGroupProject: false,
      githubUrl: 'https://github.com/Gaetano-Leanza/El-Pollo-Loco',
      localUrl: 'https://www.gaetano-leanza-el-pollo-loco.de',
      texts: {
        about: 'aboutProjectPollo',
        organise: 'TextPollo',
      },
    },
    {
      id: 2,
      name: 'Join',
      image: 'img/my project section/Join.jpeg',
      tech: 'Angular, TypeScript, SCSS, Firebase',
      techIcons: [
        { name: 'Angular', src: 'img/icons/Icon-Angular.svg' },
        { name: 'TypeScript', src: 'img/icons/Icon-Typescript.svg' },
        { name: 'SCSS', src: 'img/icons/Icon-SCSS.svg' },
        { name: 'Firebase', src: 'img/icons/Icon-Firebase.svg' },
      ],
      duration: 'duration2',
      isGroupProject: true,
      githubUrl: 'https://github.com/Gaetano-Leanza/Join',
      localUrl: 'https://www.gaetano-leanza-join.de',
      texts: {
        about: 'aboutProjectJoin',
        organise: 'TextJoin',
        experience: 'Text2Join',
      },
    },
    {
      id: 3,
      name: 'Videoflix',
      image: 'img/my project section/videoflix.jpeg',
      tech: 'Django, Python, PostgreSQL, Docker, DRF',
      techIcons: [
        { name: 'Django', src: 'img/icons/Icon-Django.svg' },
        { name: 'Python', src: 'img/icons/Icon-Python.svg' },
        { name: 'PostgreSQL', src: 'img/icons/Icon-PostgreSQL.svg' },
        { name: 'Docker', src: 'img/icons/Icon-Docker.svg' },
        { name: 'DRF', src: 'img/icons/Icon-DRF.svg' },
      ],
      duration: 'duration3',
      isGroupProject: false,
      githubUrl: 'https://github.com/Gaetano-Leanza/videoflix',
      localUrl: 'https://www.gaetano-leanza-videoflix.de',
      texts: {
        about: 'aboutProjectVideoflix',
        organise: 'TextVideoflix',
      },
    },
  ];

  selectProject(id: number): void {
    this.selectedProject = id;
  }

  get selected(): Project {
    return (
      this.projects.find((p) => p.id === this.selectedProject) ??
      this.projects[0]
    );
  }
}
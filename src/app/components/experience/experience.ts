import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface ExperienceItem {
  company: string;
  location: string;
  role: string;
  period: string;
  icon: string;
  points: string[];
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.html',
  styleUrl: './experience.css'
})
export class ExperienceComponent {
  experiences: ExperienceItem[] = [
    {
      company: 'Concordia University',
      location: 'Montreal, QC, Canada',
      role: 'Graduate Teaching Assistant',
      period: 'Sep 2024 - Dec 2024',
      icon: 'fa-solid fa-graduation-cap',
      points: [
        'Led Java programming tutorials and mentored 34 students to improve their algorithmic problem-solving abilities.',
        'Managed lab sessions, providing hands-on coding support and guiding students on data structure implementations.'
      ]
    },
    {
      company: 'Infosys Limited',
      location: 'India',
      role: 'Systems Engineer',
      period: 'Aug 2022 - Jul 2023',
      icon: 'fa-solid fa-server',
      points: [
        'Built key dispatch features in Angular, optimizing real-time tracking for 1,000+ daily operations and cutting dispatch errors by 20%.',
        'Resolved 50+ critical backlog bugs across Angular and Spring Boot in the Precision Dispatch System application.',
        'Conducted thorough unit testing, reaching 90% code coverage across systems.',
        'Developed a pagination technique to optimize charts display, reducing data payload per request by 3x.'
      ]
    },
    {
      company: 'Alore-Growth OS',
      location: 'India',
      role: 'Front-End Engineer Intern',
      period: 'Mar 2021 - Mar 2022',
      icon: 'fa-solid fa-laptop-code',
      points: [
        'Led the end-to-end development of an internal reporting tool in Angular and Spring Boot, boosting employee activity monitoring efficiency by 85%.',
        'Designed UI components for Alore’s Chrome extension, executing efficient DOM parsing and async data fetching.',
        'Implemented responsive dashboards, driving a 30% increase in cross-device client engagement.',
        'Integrated SonarQube with CI/CD pipelines and wrote unit tests, reducing technical debt and lifting coverage from 75% to 93%.'
      ]
    }
  ];
}

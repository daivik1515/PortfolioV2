import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  title: string;
  description: string;
  technologies: string[];
  github: string;
  demo?: string;
  icon: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class ProjectsComponent {
  projects: Project[] = [
    {
      title: 'Bridgeify - Job Portal',
      description: 'Architected an enterprise-grade job portal using Spring Boot and MVC architecture. Integrated Spring Security, relational databases, Summernote rich-text editor, application tracking workflows, and dynamic search query endpoints.',
      technologies: ['Java 17', 'Spring Boot 6', 'Hibernate', 'MySQL', 'Thymeleaf'],
      github: 'https://github.com/daivik1515/Bridgeify.git',
      icon: 'fa-solid fa-briefcase'
    },
    {
      title: 'Talkytron AI Chatbot',
      description: 'Developed TalkyTron, an AI-powered conversational assistant using React and the Gemini API. Designed responsive layout components, implemented efficient state wrappers, optimized REST response thresholds, and deployed to Vercel.',
      technologies: ['React', 'Gemini API', 'Node.js', 'CSS3', 'JavaScript'],
      github: 'https://github.com/daivik1515/Talkytron.git',
      demo: 'https://talkytron.vercel.app/',
      icon: 'fa-solid fa-robot'
    },
    {
      title: 'ShopHere E-Commerce',
      description: 'Designed a fully responsive online shopping system utilizing Angular, Node, Express, and MongoDB. Features secure CRUD product uploads, catalog query filters, cart calculations, and checkout routines. Designed for cross-device support.',
      technologies: ['Angular', 'MongoDB', 'Express', 'Node.js', 'TypeScript'],
      github: 'https://github.com/daivik1515/shophere.git',
      icon: 'fa-solid fa-cart-shopping'
    },
    {
      title: 'Sign Language CNN',
      description: 'A deep learning gesture classification pipeline targeting accessibility helper systems. Evaluates CNN networks (LeNet, VGG, ResNet) using precision, recall, and ROC curves, leveraging transfer learning and hyperparameter tuning.',
      technologies: ['Python', 'Jupyter NB', 'PyTorch', 'Scikit-learn', 'Matplotlib'],
      github: 'https://github.com/daivik1515/Sign-Language-Gesture-Classification.git',
      icon: 'fa-solid fa-hands-asl-interpreting'
    },
    {
      title: 'Risk Warzone Boardgame',
      description: 'Command-line strategy simulation game built in Java matching SOLID design principles. Implements State machine design patterns for turn cycles and Adapter abstractions for card actions, backed by extensive JUnit test suites.',
      technologies: ['Java', 'JUnit 5', 'Git', 'OOP', 'SOLID Design'],
      github: 'https://github.com/daivik1515/Risk-Warzone.git',
      icon: 'fa-solid fa-shield-halved'
    },
    {
      title: 'Portfolio Landing Page',
      description: 'Fully responsive personal showcase designed with cutting-edge glowing dark-mode UI guidelines. Built in Angular with standalone components, interactive terminal emulators, dynamic timeline components, and scroll-spy navigation.',
      technologies: ['Angular', 'TypeScript', 'HTML5', 'CSS3', 'Canvas API'],
      github: 'https://github.com/daivik1515',
      icon: 'fa-solid fa-laptop-code'
    }
  ];
}

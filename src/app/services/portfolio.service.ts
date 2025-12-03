import { Injectable } from '@angular/core';
import { PortfolioData, SocialLink, Project, Technology } from '../models/portfolio.model';

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
  private portfolioData: PortfolioData = {
    personalInfo: {
      name: 'Joseph Cargua',
      title: 'Software Engineer',
      bio: 'Apasionado desarrollador de software con experiencia en crear soluciones innovadoras y escalables. Especializado en desarrollo full-stack con enfoque en calidad y mejores prácticas.',
      email: 'josepcargua94@gmail.com',
      location: 'Puyo, Pastaza, Ecuador',
      avatar: '././assets/images/profile.jpg', 
    },
    socialLinks: [
      {
        name: 'GitHub',
        url: 'https://github.com/JosephCargua',
        icon: 'github'
      },
      {
        name: 'LinkedIn',
        url: 'https://www.linkedin.com/in/joseph-cargua-759880373/',
        icon: 'linkedin'
      },
      {
        name: 'Email',
        url: 'mailto:josepcargua94@gmail.com',
        icon: 'email'
      }
    ],
    skills: [
      { name: 'Angular', level: 90, category: 'frontend' },
      { name: 'TypeScript', level: 85, category: 'frontend' },
      { name: 'JavaScript', level: 90, category: 'frontend' },
      { name: 'Ionic', level: 85, category: 'frontend' },
      { name: 'React', level: 80, category: 'frontend' },
      { name: 'NestJS', level: 80, category: 'backend' },
      { name: 'Spring Boot', level: 80, category: 'backend' },
      { name: 'SQL', level: 85, category: 'backend' },
      { name: 'PostgreSQL', level: 80, category: 'backend' },
      { name: 'Git', level: 90, category: 'tools' },
      { name: 'Docker', level: 75, category: 'tools' },
      { name: 'AWS', level: 70, category: 'tools' },
    ],
    technologies: [
      { name: 'React', category: 'frontend', color: '#61DAFB' },
      { name: 'Angular', category: 'frontend', color: '#DD0031' },
      { name: 'Ionic', category: 'frontend', color: '#3880FF' },
      { name: 'Flutter', category: 'frontend', color: '#02569B' },
      { name: 'Java', category: 'backend', color: '#ED8B00' },
      { name: 'Spring Boot', category: 'backend', color: '#6DB33F' },
      { name: 'TypeScript', category: 'backend', color: '#3178C6' },
      { name: 'NestJS', category: 'backend', color: '#EA2845' },
      { name: 'PostgreSQL', category: 'database', color: '#336791' },
      { name: 'Oracle', category: 'database', color: '#F80000' },
      { name: 'Supabase', category: 'database', color: '#3ECF8E' },
      { name: 'Git', category: 'tools', color: '#F05032' },
    ],
    projects: [
      {
        id: '1',
        title: 'messaging-application',
        description: 'Desarrollo de una aplicación de mensajería en tiempo real utilizando Angular para el frontend y Supabase para el backend. Implementa WebSockets para la comunicación en tiempo real y ofrece una experiencia de usuario fluida y responsiva.',
        technologies: ['Angular', 'TypeScript', 'Supabase'],
        liveUrl: 'https://ejemplo.com',
        githubUrl: 'https://github.com/JosephCargua/messaging-application',
        featured: true
      },
      {
        id: '2',
        title: 'Payment-schedule',
        description: 'Es una plataforma la cual permite a los usuarios simular créditos y generar un cronograma de pagos detallado',
        technologies: ['Angular', 'TypeScript', 'JavaScript'],
        githubUrl: 'https://github.com/JosephCargua/Payment-schedule',
        featured: true
      }
    ],
    experience: [
      {
        company: 'Cooperativa de Ahorro y Crédito CACPE PASTAZA LTDA.',
        position: 'BECARIO DE INGENIERIA DE SOFTWARE',
        period: 'MARZO 2025 - JULIO 2025',
        description: [
          'Desarrollo de aplicaciones web escalables',
          'Liderazgo técnico en proyectos clave',
          'Verificación de vulnerabilidades de seguridad'
        ]
      },
      {
        company: 'Empresa Electrica Ambato Regional Centro Norte S.A.',
        position: 'BECARIO DE INGENIERIA DE SOFTWARE',
        period: 'SEPTIEMBRE 2025 - PRESENTE',
        description: [
          'Comunicación con el cliente y análisis de requisitos',
          'Desarrollo de API en Spring Boot con Java',
          'Documentación de API',
          'Desarrollo PL/SQL en Oracle Database',
          ' Implementación de Web Socket para notificaciones en tiempo real',
          'Integración con servicios externos en Angular'
        ]
      }
    ]
  };

  getPortfolioData(): PortfolioData {
    return this.portfolioData;
  }

  updatePersonalInfo(info: Partial<PortfolioData['personalInfo']>): void {
    this.portfolioData.personalInfo = { ...this.portfolioData.personalInfo, ...info };
  }

  addProject(project: Project): void {
    this.portfolioData.projects.push(project);
  }

  updateSocialLinks(links: SocialLink[]): void {
    this.portfolioData.socialLinks = links;
  }
}


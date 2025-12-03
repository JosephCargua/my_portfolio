import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { PortfolioData, Skill } from '../../models/portfolio.model';
import { NavbarComponent } from '../navbar/navbar.component';
import { ProjectCardComponent } from '../project-card/project-card.component';
import { SkillBadgeComponent } from '../skill-badge/skill-badge.component';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule, NavbarComponent, ProjectCardComponent, SkillBadgeComponent],
  templateUrl: './portfolio.component.html',
  styleUrl: './portfolio.component.scss'
})
export class PortfolioComponent implements OnInit {
  portfolioData!: PortfolioData;
  visibleSkills: Skill[] = [];
  featuredProjects: any[] = [];
  otherProjects: any[] = [];
  currentYear: number = new Date().getFullYear();

  constructor(private portfolioService: PortfolioService) {}

  ngOnInit() {
    this.portfolioData = this.portfolioService.getPortfolioData();
    this.organizeProjects();
    this.visibleSkills = this.portfolioData.skills;
    setTimeout(() => {
      this.initAnimations();
    }, 100);
  }

  initAnimations() {
    this.createParticles();
    this.animateOnScroll();
  }

  createParticles() {
    const heroSection = document.querySelector('.hero-section');
    if (!heroSection) return;

    for (let i = 0; i < 50; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.top = Math.random() * 100 + '%';
      particle.style.animationDelay = Math.random() * 3 + 's';
      particle.style.animationDuration = (Math.random() * 3 + 2) + 's';
      heroSection.appendChild(particle);
    }
  }

  @HostListener('window:scroll', [])
  onScroll() {
    this.animateOnScroll();
  }

  organizeProjects() {
    this.featuredProjects = this.portfolioData.projects.filter(p => p.featured);
    this.otherProjects = this.portfolioData.projects.filter(p => !p.featured);
  }

  getSkillsByCategory(category: string): Skill[] {
    return this.portfolioData.skills.filter(skill => skill.category === category);
  }

  getTechnologiesByCategory(category: string) {
    return this.portfolioData.technologies.filter(tech => tech.category === category);
  }

  animateOnScroll() {
    const elements = document.querySelectorAll('.fade-in');
    elements.forEach((element, index) => {
      const elementTop = element.getBoundingClientRect().top;
      const elementVisible = 150;
      
      if (elementTop < window.innerHeight - elementVisible) {
        setTimeout(() => {
          element.classList.add('visible');
        }, index * 100);
      }
    });

    const parallaxElements = document.querySelectorAll('.parallax');
    parallaxElements.forEach(element => {
      const rect = element.getBoundingClientRect();
      const scrolled = window.pageYOffset;
      const rate = scrolled * -0.5;
      (element as HTMLElement).style.transform = `translateY(${rate}px)`;
    });
  }

  scrollToSection(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}

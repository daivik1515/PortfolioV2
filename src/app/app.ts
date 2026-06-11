import { Component, HostListener, signal } from '@angular/core';
import { NavbarComponent } from './components/navbar/navbar';
import { HeroComponent } from './components/hero/hero';
import { AboutComponent } from './components/about/about';
import { ExperienceComponent } from './components/experience/experience';
import { ProjectsComponent } from './components/projects/projects';
import { FooterComponent } from './components/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavbarComponent,
    HeroComponent,
    AboutComponent,
    ExperienceComponent,
    ProjectsComponent,
    FooterComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  clientX = signal(0);
  clientY = signal(0);
  outerX = signal(0);
  outerY = signal(0);
  isMouseOnScreen = signal(false);
  isHovering = signal(false);

  constructor() {
    this.animateOuterCursor();
  }

  @HostListener('window:mousemove', ['$event'])
  onMouseMove(event: MouseEvent) {
    this.isMouseOnScreen.set(true);
    this.clientX.set(event.clientX);
    this.clientY.set(event.clientY);

    // Dynamic hover detection for buttons and links
    const target = event.target as HTMLElement;
    const isClickable = target && (
      target.tagName === 'A' ||
      target.tagName === 'BUTTON' ||
      target.closest('a') !== null ||
      target.closest('button') !== null ||
      window.getComputedStyle(target).cursor === 'pointer'
    );
    this.isHovering.set(!!isClickable);
  }

  @HostListener('window:mouseout', ['$event'])
  onMouseOut(event: MouseEvent) {
    // Hide custom cursor elements if the mouse leaves the browser viewport
    if (!event.relatedTarget || (event.relatedTarget as HTMLElement).nodeName === 'HTML') {
      this.isMouseOnScreen.set(false);
    }
  }

  animateOuterCursor() {
    const ease = () => {
      const targetX = this.clientX();
      const targetY = this.clientY();
      const currentX = this.outerX();
      const currentY = this.outerY();

      // Smooth interpolation ease (0.15) for trailing delay
      this.outerX.set(currentX + (targetX - currentX) * 0.15);
      this.outerY.set(currentY + (targetY - currentY) * 0.15);

      requestAnimationFrame(ease);
    };
    requestAnimationFrame(ease);
  }
}

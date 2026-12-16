import { Component, computed, signal } from '@angular/core';
import { PROFILE, GLANCE, PILLARS, NUMBERS, JOBS, WORK, SKILL_LEVELS, PROOF, HONORS } from './portfolio.data';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  profile = PROFILE; glance = GLANCE; pillars = PILLARS; numbers = NUMBERS;
  jobs = JOBS; work = WORK; skills = SKILL_LEVELS; proof = PROOF; honors = HONORS;
  year = new Date().getFullYear();

  idx = signal(0);
  menuOpen = signal(false);
  current = computed(() => this.work[this.idx()]);
}

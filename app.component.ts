import { Component } from '@angular/core';
import { HabitComponent } from './habit/habit.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HabitComponent],
  template: `
    <h1 style="text-align:center; margin:20px;">🔥 Habit Tracker</h1>
    <app-habit></app-habit>
  `
})
export class AppComponent {}

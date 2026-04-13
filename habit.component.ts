import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Habit {
  _id?: string;
  name: string;
  completedCount?: number;
  streak?: number;
  lastCompletedDate?: Date;
}

@Component({
  selector: 'app-habit',
  standalone: true,
  imports: [NgFor, NgIf, FormsModule],
  templateUrl: './habit.html',
  styleUrls: ['./habit.css']
})
export class HabitComponent implements OnInit {
  habits: Habit[] = [];
  newHabitName: string = '';
  private apiUrl = 'http://localhost:5000/habits';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadHabits();
  }

  loadHabits(): void {
    this.http.get<Habit[]>(this.apiUrl).subscribe(data => {
      this.habits = data;
    });
  }

  addHabit(): void {
    if (!this.newHabitName.trim()) return;

    this.http.post<Habit>(this.apiUrl, { name: this.newHabitName })
      .subscribe(habit => {
        this.habits.push(habit);
        this.newHabitName = '';
      });
  }

  completeHabit(id: string): void {
    this.http.post<Habit>(`${this.apiUrl}/${id}/complete`, {})
      .subscribe(updated => {
        const index = this.habits.findIndex(h => h._id === id);
        if (index !== -1) this.habits[index] = updated;
      });
  }

  deleteHabit(id: string): void {
    this.http.delete(`${this.apiUrl}/${id}`)
      .subscribe(() => {
        this.habits = this.habits.filter(h => h._id !== id);
      });
  }
}

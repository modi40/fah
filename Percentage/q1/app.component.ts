import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html'
})
export class AppComponent {
  students = [
    { name: 'Amit', percentage: 85 },
    { name: 'Neha', percentage: 78 },
    { name: 'Rohan', percentage: 85 },
    { name: 'Priya', percentage: 90 }
  ];

  topStudents = this.students
    .filter(s => s.percentage === 85)
    .map(s => s.name);
}

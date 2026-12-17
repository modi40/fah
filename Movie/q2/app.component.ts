import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html'
})
export class AppComponent {
  students = [
    { name: 'Amit', sport: 'Basketball' },
    { name: 'Neha', sport: 'Cricket' },
    { name: 'Rohan', sport: 'Basketball' },
    { name: 'Priya', sport: 'Football' }
  ];

  basketballStudents = this.students
    .filter(s => s.sport === 'Basketball')
    .map(s => s.name);
}

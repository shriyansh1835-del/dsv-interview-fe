import { Component, signal } from '@angular/core';
import { TaskComponent } from './task-component/task-component';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [TaskComponent, RouterModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('demo');
}

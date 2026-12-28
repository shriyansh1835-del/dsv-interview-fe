import { Component, OnInit } from '@angular/core';
import { TaskService } from './service/task.service';
import { Task } from './interfaces/task.interface';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-component',
  imports: [CommonModule, RouterModule],
  templateUrl: './task-component.html',
  styleUrl: './task-component.scss',
})
export class TaskComponent implements OnInit {
  public tasks: Task[] = [];

  constructor(private taskService: TaskService, private router: Router) {

  }

  ngOnInit(): void {
    this.taskService.getTasks().subscribe({
      next: (data) => {
        console.log(data);
        this.tasks = data as Task[];
      },
      error: (error) => {
        console.error(error);
      }
    });
  }

  createTask(): void {
    this.router.navigate(['/createTask']);
  }

  deleteTask(taskId: number): void {
    this.taskService.deleteTask(taskId).subscribe({
      next: () => {
        console.log(`Task with ID ${taskId} deleted successfully.`);
        // Refresh the task list after deletion
        this.ngOnInit();
      },
      error: (error) => {
        console.error(`Error deleting task with ID ${taskId}:`, error);
      }
    });
  }

  editTask(taskId: number): void {
    this.router.navigate(['/createTask'], { queryParams: { id: taskId } });
  }
  
}

import { Component } from '@angular/core';
import { TaskService } from '../task-component/service/task.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-form-component',
  imports: [FormsModule],
  templateUrl: './task-form-component.html',
  styleUrl: './task-form-component.scss',
})
export class TaskFormComponent {
  public id: number | null = null;
  public task: any = {
    id: null,
    title: '',
    description: '',
    completed: false
  };


    constructor(private taskService: TaskService, private router: Router) { 
      this.router.routerState.root.queryParams.subscribe(params => {
        if (params['id']) {
          this.id = +params['id'];
        }
      });

      this.taskService.getTasks().subscribe(tasks => {
        if (this.id !== null) {
          const existingTask = tasks.find(t => t.id === this.id);
          if (existingTask) {
            this.task = { ...existingTask };
          } else {
            console.warn(`Task with ID ${this.id} not found.`);
          }
        }
      });
    }

    updateTask(task: any): void {
      if (this.id !== null) {
        task.id = this.id;
        this.taskService.updateTask(task).subscribe({
          next: (updatedTask) => {
            console.log('Task updated successfully:', updatedTask);
            this.router.navigate(['/tasks']);
          },
          error: (error) => {
            console.error('Error updating task:', error);
          }
        });
      } else {
        console.warn('No task ID provided for update.');
      }
    }

    createTask(task: any): void {
      this.taskService.createTask(task).subscribe({
        next: (createdTask) => {
          console.log('Task created successfully:', createdTask);
          this.router.navigate(['/tasks']);
        },
        error: (error) => {
          console.error('Error creating task:', error);
        }
      });
    }
}

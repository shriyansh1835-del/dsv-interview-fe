import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Task } from "../interfaces/task.interface";
import { Observable, of } from "rxjs";

@Injectable({
    providedIn: 'root'
})
export class TaskService {

    private readonly baseUrl: string = 'http://localhost:8080/tasks';
    public tasks: Task[] = [];

    constructor(private http: HttpClient) { 
        this.getTasks().subscribe(tasks => {
            this.tasks = tasks;
        });
    }

    public getTasks(): Observable<Task[]> {
        return this.http.get<Task[]>(this.baseUrl);
    }

    public createTask(task: Task): Observable<Task> {
        return this.http.post<Task>(this.baseUrl, task);
    }

    public updateTask(task: Task): Observable<Task | null> {
        if (!task.id) {
            console.warn('Invalid request');
            return of(null);
        }

        const url = `${this.baseUrl}/${task.id}`;
        return this.http.put<Task>(url, task);
    }

    public deleteTask(taskId: number): Observable<void> {
        const url = `${this.baseUrl}/${taskId}`;
        return this.http.delete<void>(url);
    }
}
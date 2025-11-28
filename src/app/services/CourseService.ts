// src/app/services/course.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Course {
  id: number;
  coursename: string;
  courseid: string;
  enrolleddate: string;
  instructorname: string;
  instructorinstitution: string;
  enrolledcount: number;
  youtubeurl: string;
  websiteurl: string;
  coursetype: string;
  skilllevel: string;
  language: string;
  description: string;
  isPremuim: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class CourseService {
  private apiUrl = 'http://localhost:8080/api/courses'; // change l'URL si nécessaire

  constructor(private http: HttpClient) {}

  getCourses(): Observable<Course[]> {
    return this.http.get<Course[]>(this.apiUrl);
  }

  deleteCourse(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  updateCourse(id: number, course: Course): Observable<Course> {
    return this.http.put<Course>(`${this.apiUrl}/${id}`, course);
  }
}

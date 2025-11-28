import { Component, OnInit } from '@angular/core';
import { CourseService } from 'src/app/services/CourseService';

@Component({
  selector: 'app-gest-cours',
  templateUrl: './gest-cours.component.html',
  styleUrls: ['./gest-cours.component.css']
})
export class GestCoursComponent implements OnInit {
   courses:any[] = [];
  editingCourseId: number | null = null;
  editedCourse: any | null = null;

  constructor(private courseService: CourseService) {}

  ngOnInit(): void {
    this.loadCourses();
  }

  loadCourses(): void {
    this.courseService.getCourses().subscribe(data => {
      this.courses = data;
    });
  }

  deleteCourse(id: number): void {
    if (confirm('Voulez-vous vraiment supprimer ce cours ?')) {
      this.courseService.deleteCourse(id).subscribe(() => {
        this.courses = this.courses.filter(c => c.id !== id);
      });
    }
  }

  editCourse(course: any): void {
    this.editingCourseId = course.id;
    this.editedCourse = { ...course }; // copie profonde pour modifier sans affecter la liste originale
  }

  saveCourse(): void {
    if (this.editedCourse) {
      this.courseService.updateCourse(this.editedCourse.id, this.editedCourse).subscribe(updated => {
        const index = this.courses.findIndex(c => c.id === updated.id);
        if (index !== -1) {
          this.courses[index] = updated;
        }
        this.editingCourseId = null;
        this.editedCourse = null;
      });
    }
  }

  cancelEdit(): void {
    this.editingCourseId = null;
    this.editedCourse = null;
  }
}

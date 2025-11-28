import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { Course } from 'src/app/models/course';
import { Option, Question } from 'src/app/models/quiz';
import { ProfessorService } from 'src/app/services/professor.service';
import { QuizService } from 'src/app/services/quiz.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-add-quiz',
  templateUrl: './add-quiz.component.html',
  styleUrls: ['./add-quiz.component.css']
})
export class AddQuizComponent implements OnInit {

  constructor(private _router:Router, private _service : ProfessorService, private _quizService: QuizService) { }
  question: Question[] = []
  coursenames : Course[] = [];
  selectedCourse: string | undefined
  ngOnInit(): void {
        this._service.getAllCourses().subscribe(data => this.coursenames = data)

  }

  addQuiz(): void {
    let qst = new Question()
    let opt = new Option()
    opt.correct = 1
    qst.options.push(opt)
    this.question.push(qst)
  }

  deleteQuiz(quizId : number): void {
    if(this.question.length > quizId)
     this.question.splice(quizId, 1);
  }

  addOption(quizId : number): void {
    if(this.question.length > quizId)
      this.question[quizId].options.push(new Option());
  }

  deleteOption(quizId : number, optionid: number): void {
    if(this.question.length > quizId)
      this.question[quizId].options.splice(optionid, 1);

  }



  sendQuiz() {

    if (this.selectedCourse && this.question.length > 0)
      this._quizService.createQuestion(this.selectedCourse!, this.question).subscribe(data => {
              const Toast = Swal.mixin({
                                toast: true,
                                position: "top-end",
                                showConfirmButton: false,
                                timer: 3000,
                                timerProgressBar: true,
                                didOpen: (toast) => {
                                  toast.onmouseenter = Swal.stopTimer;
                                  toast.onmouseleave = Swal.resumeTimer;
                                }
                              });
              Toast.fire({
                icon: "success",
                title: "Quiz added successfully"
              });
              this._router.navigate(['/courselist'])
    })
  }

}

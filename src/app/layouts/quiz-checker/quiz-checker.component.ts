import { Component, Input, OnInit } from '@angular/core';
import { Course } from 'src/app/models/course';
import { Question } from 'src/app/models/quiz';
import { LoginService } from 'src/app/services/login.service';
import { QuizService } from 'src/app/services/quiz.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-quiz-checker',
  templateUrl: './quiz-checker.component.html',
  styleUrls: ['./quiz-checker.component.css']
})
export class QuizCheckerComponent implements OnInit {
  questions: Question[] = [];
  selectedOptions: number[] = [];
  @Input() course! : Course | undefined;
  result: boolean = false
  constructor(private _quizeService: QuizService, public loginService: LoginService) {

  }
  ngOnInit(): void {
    this._quizeService.getQuestions(this.course?.courseid).subscribe(data => this.questions = data)
  }

  onSelectOption(questionIndex: number, optionIndex: number) {
    this.selectedOptions[questionIndex] = optionIndex;
  }

  onSubmit() {
    const results = this.questions.map((q, index) => {
      const selected = this.selectedOptions[index];
      const correct = q.options[selected]?.correct == 1 || false;
      return {
        question: q.content,
        selectedAnswer: q.options[selected]?.content,
        correct
      };
    });

    let result = true

    results.forEach(element => {
      if(!element.correct)
        result = false
    });


    if (result) {
      this.result = true
      Swal.fire({
        icon: "success",
        title: "Correct!",
        text: "You answered the question correctly. 🎉",
      });
    }else {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "That is not the correct answer. Try again!",
      });
    }
  }

}

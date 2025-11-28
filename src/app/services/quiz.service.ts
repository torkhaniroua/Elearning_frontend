import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Question } from '../models/quiz';


const NAV_URL = environment.apiURL;
@Injectable({
  providedIn: 'root'
})
export class QuizService {

    constructor(private http : HttpClient) { }

   createQuestion(
      courseId: string,
      quiz: Question[]
    ): Observable<Comment> {
      let params = new HttpParams().set('courseId', courseId);

      return this.http.post<Comment>(`${NAV_URL}/quiz/question`, quiz, {params});
    }


    getQuestions(courseId: string | undefined): Observable<Question[]> {
      return this.http.get<Question[]>(`${NAV_URL}/quiz/course/${courseId}/questions`);
    }



  private apiUrll = 'http://localhost:8080/quiz'; // ton endpoint



  getQuestionss(): Observable<Question[]> {
    return this.http.get<Question[]>(this.apiUrll);
  }

}

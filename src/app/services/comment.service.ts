import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Professor } from '../models/professor';
import { Comment } from '../models/comment';

const NAV_URL = environment.apiURL;

@Injectable({
  providedIn: 'root'
})
export class CommentService
{
  BASE_URL = NAV_URL + "/comments";

  constructor(private http : HttpClient) { }

 createComment(
    comment: Comment
  ): Observable<Comment> {
    let params = new HttpParams()
    .set('courseId', comment.courseId)
    .set('content', comment.content)
    .set('rating', comment.rating);
    if (comment.userId) params = params.set('userId', comment.userId!);
    if (comment.professorId) params = params.set('professorId', comment.professorId);

    return this.http.post<Comment>(this.BASE_URL, comment.content, {params});
  }


  getCommentsByCourse(courseId: string | undefined): Observable<Comment[]> {
    return this.http.get<Comment[]>(`${this.BASE_URL}/course/${courseId}`);
  }


  deleteComment(commentId: number): Observable<void> {
    return this.http.delete<void>(`${this.BASE_URL}/${commentId}`);
  }

  getAverageCourseRating(courseId: string): Observable<number> {
    return this.http.get<number>(`${this.BASE_URL}/course/${courseId}/rating`);
  }

}

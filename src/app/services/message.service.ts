import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Message } from '../models/message';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class MessageService {

  private apiUrl = environment.apiURL;

  constructor(private http: HttpClient) {}

  sendMessageFromUser(userId: string, professorId: string, content: string): Observable<any> {
    const params = new HttpParams()
      .set('userId', userId)
      .set('professorId', professorId)
      .set('content', content);

    return this.http.post(`${this.apiUrl}/chat/user/send`, null, { params });
  }

  sendMessageFromProfessor(professorId: string, userId: string, content: string): Observable<any> {
    const params = new HttpParams()
      .set('professorId', professorId)
      .set('userId', userId)
      .set('content', content);

    return this.http.post(`${this.apiUrl}/chat/professor/send`, null, { params });
  }

  getChat(userId: string, professorId: string): Observable<Message[]> {
    const params = new HttpParams()
      .set('userId', userId)
      .set('professorId', professorId);

    return this.http.get<Message[]>(this.apiUrl+"/chat", { params });
  }
}


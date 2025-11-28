// src/app/services/openai.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OpenAIService {
  private apiUrl = 'https://openrouter.ai/api/v1/chat/completions';
  private apiKey = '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';

  constructor(private http: HttpClient) {}

  formatText(userInput: string): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.apiKey}`
    });

    const body = {
      model: 'deepseek/deepseek-chat:free',
      messages: [
        { role: 'user', content: userInput }
      ]
    };

    return this.http.post(this.apiUrl, body, { headers });
  }
}

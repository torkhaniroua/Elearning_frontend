import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class GestUtilisateursService {
  baseUrl = environment.apiURL;

  constructor(private http: HttpClient) {}

  getAllUsers() {
    return this.http.get<any[]>(`${this.baseUrl}/users`);
  }

  getAllProfessors() {
    return this.http.get<any[]>(`${this.baseUrl}/professors`);
  }

  updateUser(email: string, data: any) {
    return this.http.put<any>(`${this.baseUrl}/users/${email}`, data);
  }

  updateProfessor(email: string, data: any) {
    return this.http.put<any>(`${this.baseUrl}/professors/${email}`, data);
  }

  deleteUser(email: string) {
    const encoded = encodeURIComponent(email);
    return this.http.delete(`${this.baseUrl}/users/${encoded}`, { responseType: 'text' });
  }

  deleteProfessor(email: string) {
    const encoded = encodeURIComponent(email);
    return this.http.delete(`${this.baseUrl}/professors/${encoded}`, { responseType: 'text' });
  }
}

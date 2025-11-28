import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Professor } from '../models/professor';
import { User } from '../models/user';
import { map } from "rxjs/operators";
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';

const NAV_URL = environment.apiURL; // ✅ utilise bien "apiURL" (majuscules exactes)

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  constructor(private _http: HttpClient) {}

  /**
   * 🔹 Login générique — fonctionne pour User et Professor
   * Le backend détecte automatiquement le type.
   */
  public loginUserFromRemote(credentials: User | Professor) {
    return this._http.post<any>(`${NAV_URL}/login/user`, credentials).pipe(
      map(data => {
        console.log("✅ Données de login reçues :", data);

        // 🧠 Détection automatique du rôle selon la réponse
        let role = 'USER';

        if (data?.user?.role) {
          role = data.user.role;
        } else if (data?.professor) {
          role = 'PROFESSOR';
        }

        // 💾 Enregistrer dans le localStorage
        localStorage.setItem(
          'userInfo',
          JSON.stringify({ ...data, role: role.toUpperCase() })
        );

        return data;
      })
    );
  }

  /**
   * 🔹 Récupère les informations d’un utilisateur connecté
   */
  getUserInfo() {
    const user = localStorage.getItem('userInfo');
    if (!user) return {};
    return JSON.parse(user);
  }

  /**
   * 🔹 Vérifie si un utilisateur est connecté
   */
  isUserLoggedIn() {
    return this.getUserInfo()?.role?.toUpperCase() === 'USER';
  }

  /**
   * 🔹 Vérifie si un professeur est connecté
   */
  isProfessorLoggedIn() {
    return this.getUserInfo()?.role?.toUpperCase() === 'PROFESSOR';
  }

  /**
   * 🔹 Vérifie si un administrateur est connecté
   */
  isAdminLoggedIn() {
    return this.getUserInfo()?.role?.toUpperCase() === 'ADMIN';
  }

  /**
   * 🔹 Récupère le token JWT depuis le localStorage
   */
  getAuthenticatedToken() {
    return this.getUserInfo()?.token || '';
  }

  /**
   * 🔹 Récupère l’email de l’utilisateur connecté
   */
  getAuthenticatedUser() {
    return (
      this.getUserInfo()?.user?.email ||
      this.getUserInfo()?.professor?.email ||
      ''
    );
  }

  /**
   * 🔹 Renvoie le rôle de l’utilisateur connecté
   */
  userType() {
    return this.getUserInfo()?.role?.toUpperCase() || 'USER';
  }

  /**
   * 🔹 Déconnexion (suppression du token et des infos locales)
   */
  logout() {
    localStorage.removeItem('userInfo');
  }

  forgotPassword(email: string, role: 'user' | 'professor'): Observable<any> {
    const payload: any = { email, role };
    return this._http.post(`${NAV_URL}/auth/forgot-password`, payload);
  }
}

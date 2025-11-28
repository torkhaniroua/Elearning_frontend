import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-oauth-callback',
  templateUrl: './oauth-callback.component.html',
  styleUrls: ['./oauth-callback.component.css']
})
export class OauthCallbackComponent implements OnInit {
  status: 'loading' | 'success' | 'error' = 'loading';
  message = 'Connexion en cours...';

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const error = params['error'];
      const payload = params['payload'];
      if (error) {
        this.status = 'error';
        this.message = decodeURIComponent(error);
        return;
      }

      if (!payload) {
        this.status = 'error';
        this.message = 'Réponse OAuth invalide.';
        return;
      }

      try {
        const decoded = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
        const data = JSON.parse(decoded);
        localStorage.setItem('userInfo', JSON.stringify(data));
        this.status = 'success';
        this.message = 'Connexion réussie, redirection...';

        // rediriger selon le rôle
        const role = (data?.role || '').toUpperCase();
        setTimeout(() => {
          if (role === 'ADMIN') {
            this.router.navigate(['/admindashboard']);
          } else if (role === 'PROFESSOR') {
            this.router.navigate(['/professordashboard']);
          } else {
            this.router.navigate(['/userdashboard']);
          }
        }, 500);
      } catch (e) {
        console.error('OAuth payload parse error', e);
        this.status = 'error';
        this.message = 'Impossible de lire les données de connexion.';
      }
    });
  }
}

import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RegistrationService } from 'src/app/services/registration.service';

@Component({
  selector: 'app-email-verify',
  templateUrl: './email-verify.component.html',
  styleUrls: ['./email-verify.component.css']
})
export class EmailVerifyComponent implements OnInit {
  loading = true;
  success: boolean | null = null;
  message = '';

  constructor(
    private route: ActivatedRoute,
    private registrationService: RegistrationService
  ) {}

  ngOnInit(): void {
    const token = this.route.snapshot.queryParamMap.get('token');
    if (!token) {
      this.loading = false;
      this.success = false;
      this.message = 'Token manquant ou invalide.';
      return;
    }

    this.registrationService.verifyEmail(token).subscribe({
      next: () => {
        this.loading = false;
        this.success = true;
        this.message = 'Email vérifié avec succès. Vous pouvez maintenant vous connecter.';
      },
      error: () => {
        this.loading = false;
        this.success = false;
        this.message = 'Échec de vérification : token invalide ou expiré.';
      }
    });
  }
}

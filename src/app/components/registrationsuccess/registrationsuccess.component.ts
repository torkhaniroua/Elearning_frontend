import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-registrationsuccess',
  templateUrl: './registrationsuccess.component.html',
  styleUrls: ['./registrationsuccess.component.css']
})
export class RegistrationsuccessComponent implements OnInit {

  constructor(private router : Router) { }

  ngOnInit(): void {
    // On ne redirige plus automatiquement : l'utilisateur doit d'abord cliquer
    // sur le lien reçu par email. Il pourra ensuite utiliser le bouton “Go to login”.
  }

  goToLogin(): void {
    this.router.navigate(['login']);
  }

}

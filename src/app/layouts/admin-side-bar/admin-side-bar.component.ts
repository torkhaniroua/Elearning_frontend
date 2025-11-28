import { Component, OnInit } from '@angular/core';
import { LoginService } from 'src/app/services/login.service';

@Component({
  selector: 'app-admin-side-bar',
  templateUrl: './admin-side-bar.component.html',
  styleUrls: ['./admin-side-bar.component.css']
})
export class AdminSideBarComponent implements OnInit {
  name = 'admin';
  gender = '';
  loggedUser = '';
  currRole = '';

  constructor(private loginService : LoginService) { }

  ngOnInit(): void
  {
    this.name = this.loginService.getUserInfo().user.username;

    this.gender = this.loginService.getUserInfo().user.gender;

    this.loggedUser = this.loginService.getAuthenticatedUser();

    this.currRole = this.loginService.userType();

  }

}

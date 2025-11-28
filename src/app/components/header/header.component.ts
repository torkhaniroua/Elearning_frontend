import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';
import { LoginService } from 'src/app/services/login.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {

  loggedUser = '';
  currRole = '';
  title = '';

  constructor(private _loginSerive: LoginService, private _router : Router) { }

  ngOnInit(): void
  {
        this.onRouteChange();
      this._router.events
      .pipe(
        filter(event => event instanceof NavigationEnd)
      )
      .subscribe((event) => {
        this.onRouteChange();
      });
  }

  onRouteChange(): void {
    this.loggedUser = this._loginSerive.getAuthenticatedUser();

    this.currRole = this._loginSerive.userType()
    console.log(this.loggedUser)
    if(this.loggedUser == "admin@gmail.com"){
      this.title = "Admin Dashboard";
    }
    else if(this.currRole == "professor"){
      this.title = "";
    }
    else if(this.currRole == "user"){
      this.title = "";
    }
  }

  logout()
  {
    localStorage.clear();
    this._router.navigate(['/login']);
  }

  navigateHome()
  {
    if(this._loginSerive.isAdminLoggedIn()){
      this._router.navigate(['/admindashboard']);
    }
    else if(this._loginSerive.isProfessorLoggedIn()){
      this._router.navigate(['/professordashboard']);
    }
    else if(this._loginSerive.isUserLoggedIn()){
      this._router.navigate(['/userdashboard']);
    }
  }


}

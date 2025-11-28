import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Professor } from 'src/app/models/professor';
import { User } from 'src/app/models/user';
import { LoginService } from 'src/app/services/login.service';
import * as $ from 'jquery';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  user = new User();
  professor = new Professor();
  msg = "";
  adminEmail = "";
  adminPassword = "";
  forgotMsg = "";
  showForgotModal = false;
  forgotEmail = "";
  forgotRole: 'user' | 'professor' = 'user';

  constructor(private _service : LoginService, private _router : Router) { }

  ngOnInit(): void
  {
    $(".admin-login-form").hide();
    $(".professor-login-form").hide();
    $("#userbtn").css("border", "0");
    $("#professorbtn").css("border-bottom", "1.5px solid rgb(6, 50, 53)").css("border-left", "1.5px solid rgb(6, 50, 53)").css("opacity", "0.3");;
    $("#adminbtn").css("border-bottom", "1.5px solid rgb(6, 50, 53)").css("opacity", "0.3");

    $(".userlogin").click(function(){
      $(".user-login-form").hide();
      $(".admin-login-form").show();
    });

    $("#userbtn").click(function(){
      $(".user-login-form").show();
      $(".admin-login-form").hide();
      $(".professor-login-form").hide();
      $("#userbtn").css("border", "0").css("opacity", "1");
      $("#adminbtn").css("border", "0").css("border-bottom", "1.5px solid rgb(6, 50, 53)").css("opacity", "1").css("opacity", "0.3");
      $("#professorbtn").css("border", "0").css("border-bottom", "1.5px solid rgb(6, 50, 53)").css("border-left", "1.5px solid rgb(6, 50, 53)").css("opacity", "1").css("opacity", "0.3");
    });

    $("#professorbtn").click(function(){
      $(".user-login-form").hide();
      $(".admin-login-form").hide();
      $(".professor-login-form").show();
      $("#userbtn").css("border", "0").css("border-right", "1.5px solid rgb(6, 50, 53)").css("border-bottom", "1.5px solid rgb(6, 50, 53)").css("opacity", "0.3");
      $("#adminbtn").css("border", "0").css("border-left", "1.5px solid rgb(6, 50, 53)").css("border-bottom", "1.5px solid rgb(6, 50, 53)").css("opacity", "0.3");
      $("#professorbtn").css("border", "0").css("opacity", "1");
    });

    $("#adminbtn").click(function(){
      $(".user-login-form").hide();
      $(".admin-login-form").show();
      $(".professor-login-form").hide();
      $("#userbtn").css("border", "0").css("border-bottom", "1.5px solid rgb(6, 50, 53)").css("opacity", "0.3");
      $("#adminbtn").css("border", "0").css("opacity", "1");
      $("#professorbtn").css("border", "0").css("border-right", "1.5px solid rgb(6, 50, 53)").css("border-bottom", "1.5px solid rgb(6, 50, 53)").css("opacity", "0.3");;
    });

    $(".adminlogin").click(function(){
      $(".user-login-form").show();
      $(".admin-login-form").hide();
    });
  }

  loginUser(type: String)
  {
      if(type != 'user')
      {
        this.user.email = this.adminEmail
        this.user.password = this.adminPassword
      }

      this._service.loginUserFromRemote(this.user).subscribe(
        (data: any) => {
          if( this._service.isUserLoggedIn())
           this._router.navigate(['/userdashboard']);
          else if( this._service.isAdminLoggedIn())
            this._router.navigate(['/admindashboard']);
        },
        (error: { error: any; }) => {
          console.log(error.error);
          this.msg="Bad credentials, please enter valid credentials !!!";
        }
      )
  }

  loginProfessor()
  {
      this._service.loginUserFromRemote(this.professor).subscribe(
        (data: any) => {
          this._router.navigate(['/professordashboard']);
        },
        (error: { error: any; }) => {
          console.log(error.error);
          this.msg="Bad credentials, please enter valid credentials !!!";
        }
      )
  }

  openForgot(role: 'user' | 'professor') {
    this.forgotRole = role;
    this.forgotEmail = role === 'user' ? (this.user.email || '') : (this.professor.email || '');
    this.forgotMsg = "";
    this.showForgotModal = true;
  }

  closeForgot() {
    this.showForgotModal = false;
    this.forgotMsg = "";
  }

  sendReset() {
    const emailToSend = this.forgotEmail?.trim() || (this.forgotRole === 'user' ? this.user.email : this.professor.email);
    if (!emailToSend) {
      this.forgotMsg = "Please enter your email before requesting a reset.";
      return;
    }
    this.forgotMsg = "";
    this._service.forgotPassword(emailToSend, this.forgotRole).subscribe({
      next: () => {
        this.msg = "Temporary password sent to your email.";
        this.closeForgot();
      },
      error: () => {
        this.forgotMsg = "Unable to send reset email. Check address or try again.";
      }
    });
  }

  startOAuth(provider: 'github' | 'linkedin') {
    const target = `${environment.apiURL}/oauth2/authorization/${provider}`;
    window.location.href = target;
  }
}

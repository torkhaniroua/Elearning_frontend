import { Component, OnInit } from '@angular/core';
import { LoginService } from 'src/app/services/login.service';

@Component({
  selector: 'app-side-bar',
  templateUrl: './side-bar.component.html',
  styleUrls: ['./side-bar.component.css']
})
export class SideBarComponent implements OnInit {

  loggedUser = '';
  currRole = '';


  constructor(private _loginService: LoginService) {}

  ngOnInit(): void
  {

    this.loggedUser = this._loginService.getAuthenticatedUser();

    this.currRole = this._loginService.userType();

    $("#btn").click(function(){
      $(".sidebar").toggleClass("open");
      menuBtnChange();
    });

    $(".bx-search").click(function(){
      $(".sidebar").toggleClass("open");
      menuBtnChange();
    });

    function menuBtnChange() {
     if($(".sidebar").hasClass("open")){
      $("#btn").removeClass("fa-bars").addClass("fa-ellipsis-v");
     }else {
      $("#btn").removeClass("fa-ellipsis-v").addClass("fa-bars");
     }
    }
  }

}

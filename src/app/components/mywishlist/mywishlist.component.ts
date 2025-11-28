import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { Wishlist } from 'src/app/models/wishlist';
import { LoginService } from 'src/app/services/login.service';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-mywishlist',
  templateUrl: './mywishlist.component.html',
  styleUrls: ['./mywishlist.component.css']
})
export class MywishlistComponent implements OnInit {

  wishlist : Observable<Wishlist[]> | undefined;
  loggedUser = '';
  currentRole = '';
  constructor(private _service : UserService, private _loginService: LoginService, private _router : Router) { }

 ngOnInit(): void {
  this.loggedUser = this._loginService.getAuthenticatedUser() || '';
  this.currentRole = this._loginService.userType();
  console.log(this.currentRole)
  if (this._loginService.isAdminLoggedIn()) {
    this._service.getAllWishlist().subscribe(data => {
      console.log("ALL WISHLIST:", data);
      this.wishlist = new Observable(observer => observer.next(data));
    });
  } else {
    this._service.getWishlistByEmail(this.loggedUser).subscribe(data => {
      console.log("WISHLIST FOR:", this.loggedUser, data);
      this.wishlist = new Observable(observer => observer.next(data));
    });
  }
}

  visitCourse(coursename : string)
  {
    this._router.navigate(['/fullcourse', coursename]);
  }

  openURL(url : string)
  {
    (window as any).open(url, "_blank");
  }

}

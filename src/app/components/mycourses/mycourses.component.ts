import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { OwlOptions } from 'ngx-owl-carousel-o';
import { Observable } from 'rxjs';
import { Enrollment } from 'src/app/models/enrollment';
import { LoginService } from 'src/app/services/login.service';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-mycourses',
  templateUrl: './mycourses.component.html',
  styleUrls: ['./mycourses.component.css']
})
export class MycoursesComponent implements OnInit {

  myenrollments : Observable<Enrollment[]> | undefined;
  loggedUser = '';
  currRole = '';

  constructor(private _service : UserService, private _router : Router, private _loginServie: LoginService) { }

  ngOnInit(): void
  {
    this.loggedUser = this._loginServie.getAuthenticatedUser();;

    this.currRole = this._loginServie.userType();


this._service.getEnrollmentByEmail(this.loggedUser, this.currRole).subscribe({
  next: data => {
    this.myenrollments = new Observable(observer => observer.next(data));
  },
  error: err => {
    console.error("Erreur backend détectée : ", err);
    this.myenrollments = new Observable(observer => observer.next([])); // Liste vide
  }
});

    const target = 'https://www.youtube.com/iframe_api'

  if (!this.isScriptLoaded(target)) {
    const tag = document.createElement('script')
    tag.src = target
    document.body.appendChild(tag)
  }
  }

  isScriptLoaded(target: string): boolean
  {
    return document.querySelector('script[src="' + target + '"]') ? true : false
  }

  visitCourse(coursename : string)
  {
    this._router.navigate(['/fullcourse', coursename]);
  }

  owlDragging(e: any){
    console.log(e);
  }

   owlOptions: OwlOptions = {
     loop: true,
     mouseDrag: true,
     touchDrag: true,
     margin: 50,
     stagePadding: 20,
     pullDrag: true,
     dots: false,
     navSpeed: 1000,
     autoplay: true,
     navText: ['Previous', 'Next'],
     responsive: {
       0: {
         items: 1
       },
       400: {
         items: 2
       },
       767: {
         items: 2
       },
       1024: {
         items: 3
       }
     },
     nav: true
   }

}

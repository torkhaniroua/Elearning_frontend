import { LoginService } from 'src/app/services/login.service';
import { Component, Input, OnInit } from '@angular/core';
import { Course } from 'src/app/models/course';
import { User } from 'src/app/models/user';

@Component({
  selector: 'app-certeficate',
  templateUrl: './certeficate.component.html',
  styleUrls: ['./certeficate.component.css']
})
export class CerteficateComponent implements OnInit {

  constructor(private _loginSerice:LoginService) { }
  @Input() cours!: Course | undefined;
  username : string = ""
  today : string = ""
  ngOnInit(): void {
     const now = new Date();
    this.today = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' });
    this.username = this._loginSerice.getUserInfo().user.username;
  }

}

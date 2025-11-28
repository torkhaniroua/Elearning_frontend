import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Professor } from 'src/app/models/professor';
import { LoginService } from 'src/app/services/login.service';
import { ProfessorService } from 'src/app/services/professor.service';

@Component({
  selector: 'app-professorlist',
  templateUrl: './professorlist.component.html',
  styleUrls: ['./professorlist.component.css']
})
export class ProfessorlistComponent implements OnInit {

  loggedUser = '';
  currRole = '';
  professorlist : Observable<Professor[]> | undefined;
  ChatIsOpen: boolean = false
  chatReceiver: string = ''
  constructor(private _service : ProfessorService, public _loginServie : LoginService) { }

  ngOnInit(): void
  {
    this.loggedUser = this._loginServie.getAuthenticatedUser();

    this.currRole = this._loginServie.userType();

    this.professorlist = this._service.getProfessorList();
  }


  openChat(receiver: string) {
    this.ChatIsOpen = true
    this.chatReceiver = receiver
  }

  closeChat()
  {
    this.ChatIsOpen = false
  }

  deleteUserNow(user: string) {
    this._service.DeleteProfessor(user).subscribe((data) => {
      this.professorlist = this._service.getProfessorList();
    })
  }

}

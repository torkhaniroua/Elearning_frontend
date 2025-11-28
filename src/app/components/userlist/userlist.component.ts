import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from 'src/app/models/user';
import { LoginService } from 'src/app/services/login.service';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-userlist',
  templateUrl: './userlist.component.html',
  styleUrls: ['./userlist.component.css']
})
export class UserlistComponent implements OnInit {

  users : Observable<User[]> | undefined;
  ChatIsOpen: boolean = false
  chatReceiver: string = ''
  constructor(private _serive : UserService , public _loginServie : LoginService) { }

  ngOnInit(): void
  {
    this.users = this._serive.getAllUsers();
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
    console.log(this.users);

    this._serive.DeleteUser(user).subscribe((data) => {
      this.users = this._serive.getAllUsers();
    })
  }


  updateIsPremuim (user: string, isPremuim: number) {
    this._serive.isPremuim(user, isPremuim > 0 ? 0 : 1).subscribe(() => {
      this.users = this._serive.getAllUsers();
    })
  }
}

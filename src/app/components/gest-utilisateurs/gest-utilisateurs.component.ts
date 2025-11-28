import { Component, OnInit } from '@angular/core';
import { GestUtilisateursService } from 'src/app/services/gest-utilsateurs.service';


@Component({
  selector: 'app-gest-utilisateurs',
  templateUrl: './gest-utilisateurs.component.html',
  styleUrls: ['./gest-utilisateurs.component.css']
})
export class GestUtilisateursComponent implements OnInit {
  users: any[] = [];
  professors: any[] = [];

  constructor(private gestService: GestUtilisateursService) {}

  ngOnInit(): void {
    this.loadUsers();
    this.loadProfessors();
  }

  loadUsers() {
    this.gestService.getAllUsers().subscribe(data => {
      // Hide admin accounts from the user list view
      this.users = (data || []).filter(u => (u.role || '').toUpperCase() !== 'ADMIN');
    });
  }

  loadProfessors() {
    this.gestService.getAllProfessors().subscribe(data => {
      this.professors = data;
    });
  }

  updateUser(user: any) {
    const updated = { ...user, username: prompt('Nouveau nom', user.username) || user.username };
    this.gestService.updateUser(user.email, updated).subscribe(() => {
      this.loadUsers();
    });
  }

  updateProfessor(prof: any) {
    const updated = { ...prof, professorname: prompt('Nouveau nom', prof.professorname) || prof.professorname };
    this.gestService.updateProfessor(prof.email, updated).subscribe(() => {
      this.loadProfessors();
    });
  }

  deleteUser(email: string) {
    if (confirm('Confirm user deletion\?')) {
      this.gestService.deleteUser(email).subscribe(() => this.loadUsers());
    }
  }

  deleteProfessor(email: string) {
    if (confirm('Confirm professor deletion\?')) {
      this.gestService.deleteProfessor(email).subscribe(() => this.loadProfessors());
    }
  }

  selectedUser: any = null;
isProfessor: boolean = false;
editableKeys: string[] = [];

editUser(user: any) {
  this.selectedUser = { ...user };
  this.isProfessor = false;
  this.editableKeys = [
    'username', 'userid', 'mobile', 'gender', 'profession',
    'address', 'password', 'role', 'isPremuim'
  ];
}

editProfessor(prof: any) {
  this.selectedUser = { ...prof };
  this.isProfessor = true;
  this.editableKeys = [
    'professorname', 'professorid', 'degreecompleted',
    'institutionname', 'department', 'experience',
    'mobile', 'gender', 'password', 'status'
  ];
}

saveChanges() {
  if (this.isProfessor) {
    this.gestService.updateProfessor(this.selectedUser.email, this.selectedUser).subscribe(() => {
      this.loadProfessors();
      this.cancelEdit();
    });
  } else {
    this.gestService.updateUser(this.selectedUser.email, this.selectedUser).subscribe(() => {
      this.loadUsers();
      this.cancelEdit();
    });
  }
}

cancelEdit() {
  this.selectedUser = null;
}

}

import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Professor } from 'src/app/models/professor';
import { LoginService } from 'src/app/services/login.service';
import { ProfessorService } from 'src/app/services/professor.service';

@Component({
  selector: 'app-approvalstatus',
  templateUrl: './approvalstatus.component.html',
  styleUrls: ['./approvalstatus.component.css']
})
export class ApprovalstatusComponent implements OnInit {

  currRole = '';
  loggedUser = '';
  approval : Observable<Professor[]> | undefined;
  professorlist : Observable<Professor[]> | undefined;
  responses : Observable<any> | undefined;

  constructor(private _service : ProfessorService, public _logService: LoginService) { }

  ngOnInit(): void
  {
    this.loggedUser = this._logService.getAuthenticatedUser();

    this.currRole = this._logService.userType();

    this.professorlist = this._service.getProfessorList();
    this.approval = this._service.getProfessorListByEmail(this.loggedUser);

    if(this._logService.isProfessorLoggedIn())
    {
      $("#adminapproval").hide();
      $("#professorapproval").show();
    }
    else if(this._logService.isAdminLoggedIn())
    {
      $("#adminapproval").show();
      $("#professorapproval").hide();
    }
  }

  acceptRequest(curremail : string)
  {
    this.responses = this._service.acceptRequestForProfessorApproval(curremail);
    $("#acceptbtn").hide();
    $("#rejectbtn").hide();
    $("#acceptedbtn").show();
    $("#rejectedbtn").hide();
  }

  rejectRequest(curremail : string)
  {
    this.responses = this._service.rejectRequestForProfessorApproval(curremail);
    $("#acceptbtn").hide();
    $("#rejectbtn").hide();
    $("#acceptedbtn").hide();
    $("#rejectedbtn").show();
  }

}

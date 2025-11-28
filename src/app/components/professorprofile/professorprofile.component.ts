import { LoginService } from 'src/app/services/login.service';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Professor } from 'src/app/models/professor';
import { ProfessorService } from 'src/app/services/professor.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-professorprofile',
  templateUrl: './professorprofile.component.html',
  styleUrls: ['./professorprofile.component.css']
})
export class ProfessorprofileComponent implements OnInit {

  profileDetails: Professor[] = [];
  professor: Professor = new Professor();
  msg = ' ';
  currRole = '';
  loggedUser = '';
  temp = false;
  profConfirmPassword = '';
  countryCodes = [
    { code: '+49', label: 'Germany' },
    { code: '+33', label: 'France' },
    { code: '+39', label: 'Italy' },
    { code: '+44', label: 'UK' },
    { code: '+34', label: 'Spain' },
    { code: '+216', label: 'Tunisia' },
    { code: '+1', label: 'USA/Canada' }
  ];
  selectedDial = '+49';
  mobileLocal = '';
  selectedFile: File | null = null;
  selectedFileName = '';
  avatarMsg = '';

  constructor(private _service: ProfessorService, private activatedRoute: ActivatedRoute, private _router : Router, private _loginService:LoginService) { }

  ngOnInit(): void
  {
    this.loggedUser = this._loginService.getAuthenticatedUser();
    this.currRole = this._loginService.userType();
    this.getProfileDetails(this.loggedUser);
  }

  editProfile()
  {
    $("#profilecard").hide();
    $("#profileform").show();
  }

  getProfileDetails(loggedUser : string)
  {
    this._service.getProfileDetails(this.loggedUser).subscribe({
      next: (data: Professor[]) => {
        this.profileDetails = data || [];
        if (this.profileDetails.length > 0) {
          this.professor = { ...this.profileDetails[0] };
          this.initMobile(this.professor.mobile || '');
        }
        $("#profilecard").show();
        $("#profileform").hide();
      },
      error: err => console.log(err)
    });
  }

  updateProfessorProfile()
  {
    if (this.professor.password && this.professor.password !== this.profConfirmPassword) {
      this.msg = "Password confirmation does not match.";
      return;
    }
    this.professor.mobile = `${this.selectedDial}${this.mobileLocal}`.trim();
    this._service.UpdateUserProfile(this.professor).subscribe(
      data => {
        console.log("Professor Profile Updated succesfully");
        this.msg = "Profile Updated Successfully !!!";
        $(".editbtn").hide();
        $("#message").show();
        this.temp = true;
        $("#profilecard").show();
        $("#profileform").hide();
        setTimeout(() => {
            this._router.navigate(['/professordashboard']);
          }, 6000);
      },
      error => {
        console.log("Profile Updation Failed");
        console.log(error.error);
        this.msg = "Profile Updation Failed !!!";
      }
    )
  }

  private initMobile(fullMobile: string) {
    const found = this.countryCodes.find(c => fullMobile?.startsWith(c.code));
    if (found) {
      this.selectedDial = found.code;
      this.mobileLocal = fullMobile.replace(found.code, '').trim();
    } else {
      this.selectedDial = this.countryCodes[0].code;
      this.mobileLocal = fullMobile || '';
    }
  }

  onFileSelected(event: any) {
    const file = event.target.files?.[0];
    this.selectedFile = file || null;
    this.avatarMsg = '';
    this.selectedFileName = file ? file.name : '';
  }

  uploadAvatar() {
    if (!this.selectedFile) {
      this.avatarMsg = "Choose an image first.";
      return;
    }
    this.avatarMsg = "Uploading...";
    this._service.uploadAvatar(this.loggedUser, this.selectedFile).subscribe({
      next: () => {
        this.avatarMsg = "Photo updated.";
        this.getProfileDetails(this.loggedUser);
      },
      error: () => {
        this.avatarMsg = "Upload failed.";
      }
    });
  }

  avatarUrl(prof: Professor): string {
    const url = prof.avatarUrl || '';
    if (url.startsWith('http')) return url;
    if (url.startsWith('/')) return `${environment.apiURL}${url}`;
    if (url) return `${environment.apiURL}/${url}`;
    // fallback to gender icon
    if (prof.gender && prof.gender.toLowerCase() === 'male') {
      return 'assets/img/maleprofessor.png';
    }
    return 'assets/img/femaleprofessor.png';
  }

}

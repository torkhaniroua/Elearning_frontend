import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { environment } from "src/environments/environment";
import { User } from "src/app/models/user";
import { LoginService } from "src/app/services/login.service";
import { UserService } from "src/app/services/user.service";

@Component({
  selector: "app-userprofile",
  templateUrl: "./userprofile.component.html",
  styleUrls: ["./userprofile.component.css"]
})
export class UserprofileComponent implements OnInit {

  profileDetails: User[] = [];
  user: User = new User();
  msg = " ";
  currRole = "";
  loggedUser = "";
  temp = false;
  selectedFile: File | null = null;
  avatarMsg = "";
  selectedFileName = "";
  userConfirmPassword = "";
  countryCodes = [
    { code: "+49", label: "Germany" },
    { code: "+33", label: "France" },
    { code: "+39", label: "Italy" },
    { code: "+44", label: "UK" },
    { code: "+34", label: "Spain" },
    { code: "+216", label: "Tunisia" },
    { code: "+1", label: "USA/Canada" }
  ];
  selectedDial = "+49";
  mobileLocal = "";

  constructor(private _service: UserService, private loginService: LoginService, private _router: Router) {}

  ngOnInit(): void {
    this.loggedUser = this.loginService.getAuthenticatedUser();
    this.currRole = this.loginService.userType();
    this.getProfileDetails();
  }

  editProfile() {
    $("#profilecard").hide();
    $("#profileform").show();
  }

  getProfileDetails() {
    this._service.getProfileDetails(this.loggedUser).subscribe({
      next: (data: User[]) => {
        this.profileDetails = data || [];
        if (this.profileDetails.length > 0) {
          this.user = { ...this.profileDetails[0] };
          this.initMobile(this.user.mobile || "");
        }
        $("#profilecard").show();
        $("#profileform").hide();
      },
      error: (err) => console.log(err)
    });
  }

  private initMobile(fullMobile: string) {
    const found = this.countryCodes.find((c) => fullMobile?.startsWith(c.code));
    if (found) {
      this.selectedDial = found.code;
      this.mobileLocal = fullMobile.replace(found.code, "").trim();
    } else {
      this.selectedDial = this.countryCodes[0].code;
      this.mobileLocal = fullMobile || "";
    }
  }

  updateUserProfile() {
    this.user.mobile = `${this.selectedDial}${this.mobileLocal}`.trim();
    this._service.UpdateUserProfile(this.user).subscribe(
      (data) => {
        this.msg = "Profile Updated Successfully !!!";
        $(".editbtn").hide();
        $("#message").show();
        this.temp = true;
        $("#profilecard").show();
        $("#profileform").hide();
        setTimeout(() => {
          this._router.navigate(["/userdashboard"]);
        }, 6000);
      },
      (error) => {
        this.msg = "Profile Updation Failed !!!";
      }
    );
  }

  onFileSelected(event: any) {
    const file = event.target.files?.[0];
    this.selectedFile = file || null;
    this.avatarMsg = "";
    this.selectedFileName = file ? file.name : "";
  }

  uploadAvatar() {
    if (!this.selectedFile) {
      this.avatarMsg = "Choisissez une image d'abord.";
      return;
    }
    this.avatarMsg = "Envoi en cours...";
    this._service.uploadAvatar(this.loggedUser, this.selectedFile).subscribe({
      next: () => {
        this.avatarMsg = "Photo mise à jour.";
        this.getProfileDetails();
      },
      error: (err) => {
        this.avatarMsg = "Échec de l'upload.";
        console.error(err);
      },
    });
  }

  normalizeAvatar(url?: string | null): string {
    if (!url) return "";
    // fallback for older stored values
    if (url.includes("/uploads/") && !url.includes("/uploads/avatars/")) {
      url = url.replace("/uploads/", "/uploads/avatars/");
    }
    if (url.startsWith("http")) return url;
    if (url.startsWith("/")) return `${environment.apiURL}${url}`;
    return `${environment.apiURL}/${url}`;
  }
}

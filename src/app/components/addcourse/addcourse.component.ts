import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Course } from 'src/app/models/course';
import { ProfessorService } from 'src/app/services/professor.service';
import { LoginService } from 'src/app/services/login.service';
import * as $ from 'jquery';

@Component({
  selector: 'app-addcourse',
  templateUrl: './addcourse.component.html',
  styleUrls: ['./addcourse.component.css']
})
export class AddcourseComponent implements OnInit {

  course = new Course();
  msg = ' ';
  isAdmin = false;
  professors: any[] = [];
  selectedProfessorEmail = '';

  constructor(private _professorService : ProfessorService, private _router : Router, private loginService: LoginService) { }

  ngOnInit(): void 
  {
    const info = this.loginService.getUserInfo();
    const role = this.loginService.userType();
    this.isAdmin = role === 'ADMIN';

    if (this.isAdmin) {
      this._professorService.getProfessorList().subscribe({
        next: data => this.professors = data || [],
        error: err => console.error(err)
      });
    } else if (info?.professor) {
      this.course.instructorname = info.professor.professorname || '';
      this.course.instructorinstitution = info.professor.institutionname || '';
    }

    $("#websitelink, #youtubelink").css("display","none");
    $("#websitelink").hide();
    
    $("select").on('change', function() {
      $(this).find("option:selected").each(function() {
          var option = $(this).attr("value");
          if(option === "Website") {
            $("#websitelink").css("display","block");
            $("#youtubelink").css("display","none");
          } 
          else if(option === "Youtube")
          {
            $("#youtubelink").css("display","block");
            $("#websitelink").css("display","none");
          }
      });
    }).change();
  }

  addCourse()
  {
    const info = this.loginService.getUserInfo();
    if (!this.course.instructorname) {
      this.course.instructorname = info?.professor?.professorname || info?.user?.username || this.loginService.getAuthenticatedUser();
    }
    if (!this.course.instructorinstitution) {
      this.course.instructorinstitution = info?.professor?.institutionname || 'N/A';
    }
    this.course.enrolledcount = this.course.enrolledcount || "0";

    // Normalise URLs selon le type
    if (this.course.coursetype === 'Youtube') {
      if (this.course.youtubeurl) {
        const url = this.course.youtubeurl.trim();
        const id = url.includes('v=') ? url.split('v=')[1].split('&')[0] : url.split('/').pop();
        this.course.youtubeurl = id || url;
      }
      this.course.websiteurl = '';
    } else if (this.course.coursetype === 'Website') {
      this.course.youtubeurl = '';
    } else {
      this.course.youtubeurl = '';
      this.course.websiteurl = '';
    }

    this._professorService.addCourse(this.course).subscribe(
      data => {
        console.log("Course added Successfully !!!");
        this._router.navigate(['/addchapter']);
      },
      error => {
        console.log("Process Failed");
        console.log(error.error);
        this.msg = "Course with "+this.course.coursename+" already exists !!!";
      }
    )
  }

  applyProfessorSelection() {
    if (!this.selectedProfessorEmail) return;
    const prof = this.professors.find(p => p.email === this.selectedProfessorEmail);
    if (prof) {
      this.course.instructorname = prof.professorname || '';
      this.course.instructorinstitution = prof.institutionname || '';
    }
  }

}

import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { OwlOptions } from 'ngx-owl-carousel-o';
import { Observable } from 'rxjs';
import { Course } from 'src/app/models/course';
import { LoginService } from 'src/app/services/login.service';
import { UserService } from 'src/app/services/user.service';

declare var $: any;

@Component({
  selector: 'app-courselist',
  templateUrl: './courselist.component.html',
  styleUrls: ['./courselist.component.css']
})
export class CourselistComponent implements OnInit {
  youtubecourselist: Observable<Course[]> | undefined;
  websitecourselist: Observable<Course[]> | undefined;
  courselist: Observable<Course[]> | undefined;
  enrollmentstatus: Observable<any[]> | undefined;
  wishliststatus: Observable<any[]> | undefined;

  enrollment: any = {};
  wishlist: any = {};

  loggedUser = '';
  currRole = '';
  enrolledID = '';
  enrolledURL = '';
  enrolledName = '';
  enrolledInstructorName = '';
  enrolledStatus: any;
  enrolledStatus2 = '';

  selectedFilter: string = 'All'; // All | Premium | Free

  @ViewChild('alertOne') alertOne: ElementRef | undefined;

  constructor(
    private _service: LoginService,
    private userService: UserService,
    private _router: Router
  ) {}

  ngOnInit() {
    this.loggedUser = this._service.getAuthenticatedUser();
    this.currRole = this._service.userType();

    this.youtubecourselist = this.userService.getYoutubeCourseList();
    this.websitecourselist = this.userService.getWebsiteCourseList();

    const target = 'https://www.youtube.com/iframe_api';
    if (!this.isScriptLoaded(target)) {
      const tag = document.createElement('script');
      tag.src = target;
      document.body.appendChild(tag);
    }

    $("#youtubecoursecard").css('display', 'block');
    $("#websitecoursecard").css('display', 'block');
    $("#likedbtn").hide();
    $("#enrollsuccess").hide();

    // NOTE : utilisation de jQuery ici, pourrait être refactorée en Angular way
    $("#youtubecard").click(() => {
      $("#youtubecoursecard").css('display', 'none');
      $("#websitecoursecard").css('display', 'none');
      $("#coursedetailscard").show();
    });

    $("#websitecard").click(() => {
      $("#youtubecoursecard").css('display', 'none');
      $("#websitecoursecard").css('display', 'none');
      $("#coursedetailscard").show();
    });
  }

  isScriptLoaded(target: string): boolean {
    return !!document.querySelector(`script[src="${target}"]`);
  }

  getcoursedetails(coursename: string) {
    $("#youtubecoursecard").css('display', 'none');
    $("#websitecoursecard").css('display', 'none');
    $("#coursedetailscard").show();
    this.courselist = this.userService.getCourseListByName(coursename);
    this.enrollmentstatus = this.userService.getEnrollmentStatus(coursename, this.loggedUser, this.currRole);
    this.wishliststatus = this.userService.getWishlistStatus(coursename, this.loggedUser);
    this.enrollmentstatus.subscribe(val => {
      this.enrolledStatus = val;
    });
  }

  backToCourseList() {
    $("#youtubecoursecard").css('display', 'block');
    $("#websitecoursecard").css('display', 'block');
    $("#coursedetailscard").hide();
  }

  enrollcourse(course: Course, loggedUser: string, currRole: string) {
    this.enrollment = {
      coursename: course.coursename,
      courseid: course.courseid,
      enrolledusertype: currRole,
      enrolleddate: new Date().toISOString(),
      instructorname: course.instructorname,
      instructorinstitution: course.instructorinstitution,
      enrolledcount: course.enrolledcount,
      youtubeurl: course.youtubeurl,
      websiteurl: course.websiteurl,
      coursetype: course.coursetype,
      skilllevel: course.skilllevel,
      language: course.language,
      description: course.description,
      url: course.youtubeurl || course.websiteurl
    } as any;

    this.enrolledID = course.courseid;
    this.enrolledURL = course.youtubeurl;
    this.enrolledName = course.coursename;
    this.enrolledInstructorName = course.instructorname;
    this.enrolledStatus2 = 'enrolled';

    $("#enrollbtn").hide();
    $("#enrolledbtn").show();
    setTimeout(() => {
      $("#youtubecoursecard").css('display', 'none');
      $("#websitecoursecard").css('display', 'none');
      $("#coursedetailscard").hide();
      $("#enrollsuccess").show();
    }, 5000);

    this.userService.enrollNewCourse(this.enrollment, loggedUser, currRole).subscribe(
      () => console.log('Course enrolled Successfully !!!'),
      error => console.error('Enrollment Failed !!!', error.error)
    );
  }

  addToWishList(course: Course, loggedUser: string, currRole: string) {
    this.wishlist = {
      coursename: course.coursename,
      courseid: course.courseid,
      likeduser: loggedUser,
      likedusertype: currRole,
      instructorname: course.instructorname,
      instructorinstitution: course.instructorinstitution,
      enrolledcount: course.enrolledcount,
      coursetype: course.coursetype,
      websiteurl: course.websiteurl,
      skilllevel: course.skilllevel,
      language: course.language,
      description: course.description
    } as any;

    $("#wishlistbtn").hide();
    $("#likedbtn").css('display', 'block');

    this.userService.addToWishlist(this.wishlist).subscribe(
      () => console.log('Added To Wishlist Successfully !!!'),
      error => console.error('Adding Process Failed !!!', error.error)
    );
  }

  visitCourse(coursename: string) {
    if (this.enrolledStatus?.[0] === 'enrolled' || this.enrolledStatus2 === 'enrolled') {
      this._router.navigate(['/fullcourse', coursename]);
    } else {
      $("#alertOne").modal('show');
    }
  }

  gotoURL(url: string) {
    window.open(url, "_blank");
  }

  filterCoursesByType(courseList: Course[] | null): Course[] {
    if (!courseList) return [];
    if (this.selectedFilter === 'All') return courseList;

    if (this.selectedFilter === 'Premium') {
      return courseList.filter(course => course.isPremuim === true);
    } else if (this.selectedFilter === 'Free') {
      return courseList.filter(course => course.isPremuim === false);
    } else {
      return courseList;
    }
  }

  owlDragging(e: any) {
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
      0: { items: 1 },
      400: { items: 2 },
      767: { items: 2 },
      1024: { items: 3 }
    },
    nav: true
  };
}

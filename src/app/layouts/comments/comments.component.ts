import { LoginService } from 'src/app/services/login.service';
import { Comment } from './../../models/comment';
import { Course } from './../../models/course';
import { Component, Input, OnInit } from '@angular/core';
import { CommentService } from 'src/app/services/comment.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-comments',
  templateUrl: './comments.component.html',
  styleUrls: ['./comments.component.css']
})
export class CommentsComponent implements OnInit {
  @Input() course! : Course | undefined;
  comment: Comment = new Comment();
  commentsList: Comment[] | undefined;
  constructor(private _loginService: LoginService, private _commentService :CommentService) { }

  ngOnInit(): void {
    this.comment.courseId = this.course?.courseid!
    if (this._loginService.isAdminLoggedIn() || this._loginService.isUserLoggedIn())
      this.comment.userId = this._loginService.getAuthenticatedUser()

    if (this._loginService.isProfessorLoggedIn())
      this.comment.professorId = this._loginService.getAuthenticatedUser()
    this.getListComments ()
  }


  getListComments () {
        this._commentService.getCommentsByCourse(this.course?.courseid).subscribe(
         (data) => {
            this.commentsList = data
            console.log(data)
        },
        (error: { error: any; }) => {
          console.log(error.error);
        }
    )
  }

  addComment()
  {
      this._commentService.createComment(this.comment).subscribe(
        (data: any) => {
          this.getListComments ()
          this.comment.content = ""
          this.comment.rating =   0
          const Toast = Swal.mixin({
                            toast: true,
                            position: "top-end",
                            showConfirmButton: false,
                            timer: 3000,
                            timerProgressBar: true,
                            didOpen: (toast) => {
                              toast.onmouseenter = Swal.stopTimer;
                              toast.onmouseleave = Swal.resumeTimer;
                            }
                          });
          Toast.fire({
            icon: "success",
            title: "Comment added successfully"
          });
        },
        (error: { error: any; }) => {
          console.log(error.error);
        }
      )
  }

}

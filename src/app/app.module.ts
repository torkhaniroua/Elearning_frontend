import { NgModule } from '@angular/core';
import { HTTP_INTERCEPTORS, HttpClient, HttpClientModule } from '@angular/common/http';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { AppRoutingModule } from './app-routing.module';
import { Notification } from 'rxjs';
import { AppComponent } from './app.component';
import { LoginComponent } from './components/login/login.component';
import { RegistrationComponent } from './components/registration/registration.component';
import { RegistrationsuccessComponent } from './components/registrationsuccess/registrationsuccess.component';
import { UserdashboardComponent } from './components/userdashboard/userdashboard.component';
import { ProfessordashboardComponent } from './components/professordashboard/professordashboard.component';
import { AdmindashboardComponent } from './components/admindashboard/admindashboard.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { UserprofileComponent } from './components/userprofile/userprofile.component';
import { ProfessorprofileComponent } from './components/professorprofile/professorprofile.component';
import { AddprofessorComponent } from './components/addprofessor/addprofessor.component';
import { ApprovalstatusComponent } from './components/approvalstatus/approvalstatus.component';
import { AddcourseComponent } from './components/addcourse/addcourse.component';
import { UserlistComponent } from './components/userlist/userlist.component';
import { ProfessorlistComponent } from './components/professorlist/professorlist.component';
import { CourselistComponent } from './components/courselist/courselist.component';

import { CarouselModule } from 'ngx-owl-carousel-o';
import { YouTubePlayerModule } from '@angular/youtube-player';
import { FullcourseComponent } from './components/fullcourse/fullcourse.component';
import { AddchapterComponent } from './components/addchapter/addchapter.component';
import { MycoursesComponent } from './components/mycourses/mycourses.component';
import { MywishlistComponent } from './components/mywishlist/mywishlist.component';
import { WelcomepageComponent } from './components/welcomepage/welcomepage.component';
import { AuthInterceptor } from './auth.interceptor';
import { SideBarComponent } from './layouts/side-bar/side-bar.component';
import { AdminSideBarComponent } from './layouts/admin-side-bar/admin-side-bar.component';
import { CommentsComponent } from './layouts/comments/comments.component';
import { AddQuizComponent } from './components/add-quiz/add-quiz.component';
import { QuizCheckerComponent } from './layouts/quiz-checker/quiz-checker.component';
import { CerteficateComponent } from './layouts/certeficate/certeficate.component';
import { ChatComponent } from './layouts/chat/chat.component';
import { GestCoursComponent } from './components/gest-cours/gest-cours.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { PaymentComponent } from './components/payment/payment.component';
import { GestUtilisateursComponent } from './components/gest-utilisateurs/gest-utilisateurs.component';
import { GoPremComponent } from './components/go-prem/go-prem.component';
import { ProgressComponent } from './components/progress/progress.component';
import { QuizComponent } from './components/quiz/quiz.component';
import { EmailVerifyComponent } from './components/email-verify/email-verify.component';
import { OauthCallbackComponent } from './components/oauth-callback/oauth-callback.component';
@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    RegistrationsuccessComponent,
    UserdashboardComponent,
    ProfessordashboardComponent,
    AdmindashboardComponent,
    HeaderComponent,
    FooterComponent,
    UserprofileComponent,
    ProfessorprofileComponent,
    AddprofessorComponent,
    ApprovalstatusComponent,
    AddcourseComponent,
    UserlistComponent,
    ProfessorlistComponent,
    CourselistComponent,
    FullcourseComponent,
    AddchapterComponent,
    MycoursesComponent,
    MywishlistComponent,
    WelcomepageComponent,
    SideBarComponent,
    AdminSideBarComponent,
    CommentsComponent,
    AddQuizComponent,
    QuizCheckerComponent,
    CerteficateComponent,
    ChatComponent,
    RegistrationComponent,
    GestCoursComponent,
    PaymentComponent,
    GestUtilisateursComponent,
    GoPremComponent,
    ProgressComponent,
    QuizComponent,
    EmailVerifyComponent,
    OauthCallbackComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    AppRoutingModule,
    CarouselModule,
     RouterModule,
    YouTubePlayerModule,
    BrowserAnimationsModule

  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }

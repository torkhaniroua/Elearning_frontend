import { Component, OnInit } from '@angular/core';
import { CourseService } from 'src/app/services/CourseService';
import jsPDF from 'jspdf';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-progress',
  templateUrl: './progress.component.html',
  styleUrls: ['./progress.component.css']
})
export class ProgressComponent implements OnInit {
  freeCourses: any[] = [];
  premiumCourses: any[] = [];

  progressMap: { [key: number]: number } = {};
  budgetMap: { [key: number]: number } = {};
  levelMap: { [key: number]: number } = {};
  pdfUrlMap: { [key: number]: string | null } = {};
  pdfBlobMap: { [key: number]: Blob | null } = {};
  showPreviewMap: { [key: number]: boolean } = {};

  playlistMap: { [key: number]: { title: string; videoId: string }[] } = {};
  selectedVideoMap: { [key: number]: SafeResourceUrl | null } = {};

  playlistLinks: { [key: number]: string } = {};

  // Nouvelle map pour stocker l'index courant de la vidéo pour chaque cours
  videoIndexMap: { [key: number]: number } = {};

  constructor(private courseService: CourseService, private sanitizer: DomSanitizer) {}

  ngOnInit(): void {
    this.courseService.getCourses().subscribe(courses => {
      this.freeCourses = courses.filter(c => !c.isPremuim);
      this.premiumCourses = courses.filter(c => c.isPremuim);

      this.freeCourses.forEach(course => {
        this.progressMap[course.id] = 0;
        this.budgetMap[course.id] = 0;
        this.levelMap[course.id] = 0;
        this.pdfUrlMap[course.id] = null;
        this.pdfBlobMap[course.id] = null;
        this.showPreviewMap[course.id] = false;
        this.selectedVideoMap[course.id] = null;
        this.videoIndexMap[course.id] = 0; // Initialisation index vidéo

        setInterval(() => {
          if (this.progressMap[course.id] < 100) {
            this.progressMap[course.id] += 10;
            this.budgetMap[course.id] += 5;
            if (this.progressMap[course.id] >= 100) {
              this.progressMap[course.id] = 0;
              this.levelMap[course.id]++;
            }
          }
        }, 10000);
      });

      // Exemple liens playlists (vide pour l'instant)
      this.playlistLinks = {};
    });
  }
showPdf(course: any): void {
  if (this.showPreviewMap[course.id]) {
    this.showPreviewMap[course.id] = false;
    this.selectedVideoMap[course.id] = null;
    return;
  }

  const doc = new jsPDF();
  doc.setFontSize(16);
  doc.text(course.coursename, 10, 20);
  // ... autres infos PDF

  const blob = doc.output('blob');
  const url = URL.createObjectURL(blob);

  this.pdfUrlMap[course.id] = url;
  this.pdfBlobMap[course.id] = blob;

  // Vidéo fixe avec id '2raikIQfmMY' et playlist 'PLVaasf-927w4T1f42loBJDEYbQP1wd9VB'
  const videoId = '2raikIQfmMY';
  const playlistId = 'PLVaasf-927w4T1f42loBJDEYbQP1wd9VB';
  const fixedVideoLink = `https://www.youtube.com/embed/${videoId}?list=${playlistId}&autoplay=1`;

  this.selectedVideoMap[course.id] = this.sanitizer.bypassSecurityTrustResourceUrl(fixedVideoLink);

  this.showPreviewMap[course.id] = true;
}





videoDataMap: { [key: number]: { videoId: string; playlistId: string } } = {
  1: { videoId: '2raikIQfmMY', playlistId: 'PLVaasf-927w4T1f42loBJDEYbQP1wd9VB' },
  2: { videoId: '_l4pJ7HCrl4', playlistId: 'PLrSOXFDHBtfHkq8dd3BbSaopVgRSYtgPv' }
};


  downloadPdf(course: any): void {
    const blob = this.pdfBlobMap[course.id];
    if (!blob) return;

    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${course.coursename}_details.pdf`;
    link.click();
  }



  getPlaylistId(courseId: number): string {
    const url = this.playlistLinks[courseId];
    if (!url) return '';
    const parts = url.split('list=');
    if (parts.length < 2) return '';
    return parts[1].split('&')[0];
  }

  playVideo(courseId: number, videoId: string) {
  console.log(`Lecture vidéo pour courseId=${courseId}, videoId=${videoId}`);
  this.selectedVideoMap[courseId] = this.sanitizer.bypassSecurityTrustResourceUrl(
    'https://www.youtube.com/embed/' + videoId + '?autoplay=1'
  );
  this.showPreviewMap[courseId] = true;
}
}

import { Component, OnInit } from '@angular/core';
import { QuizService } from 'src/app/services/quiz.service';
import jsPDF from 'jspdf';
import { ProfessorService } from 'src/app/services/professor.service';

@Component({
  selector: 'app-quiz',
  templateUrl: './quiz.component.html',
  styleUrls: ['./quiz.component.css']
})
export class QuizComponent implements OnInit {

  questions: any[] = [];
  selectedOptions: { [questionId: number]: any } = {};
  score: number | null = null;
  courses: any[] = [];
  selectedCourseId: string | null = null;

  constructor(private quizService: QuizService, private profService: ProfessorService) { }

  ngOnInit(): void {
    // charger la liste des cours pour filtrer les quiz
    this.profService.getAllCourses().subscribe((courses: any[]) => {
      this.courses = courses || [];
    });
  }

  onCourseChange(event: Event) {
    const courseId = (event.target as HTMLSelectElement)?.value || '';
    this.selectedCourseId = courseId;
    this.score = null;
    this.selectedOptions = {};
    if (!courseId) {
      this.questions = [];
      return;
    }
    this.quizService.getQuestions(courseId).subscribe(data => {
      this.questions = (data || []).map(q => ({
        ...q,
        options: this.shuffleOptions(q.options || [])
      }));
    });
  }

  selectOption(questionId: number, option: any) {
    this.selectedOptions[questionId] = option;
  }

  calculateScore() {
    let score = 0;
    this.questions.forEach(q => {
      const selected = this.selectedOptions[q.id];
      if (selected && selected.correct) {
        score++;
      }
    });
    this.score = score;
  }

  getPercentage(): number {
    if (this.score === null) return 0;
    return (this.score / this.questions.length) * 100;
  }
generateCertificate(studentName: string = '') {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 40;

  // === Fond beige ===
  doc.setFillColor('#fdf6e3');
  doc.rect(0, 0, pageWidth, pageHeight, 'F');

  // === Demi-cercles décoratifs en haut ===
  const circleRadius = 50;

  // Coin supérieur gauche
  doc.setFillColor('#6c5b7b');
  doc.circle(margin, margin, circleRadius, 'F');

  // Coin supérieur droit
  doc.circle(pageWidth - margin, margin, circleRadius, 'F');

  // === Ombre douce coin bas droit ===
  doc.setFillColor(100, 100, 100, 0.1); // gris très clair semi-transparent
  doc.ellipse(pageWidth - 80, pageHeight - 60, 60, 20, 'F'); // ombre ovale

  // === Titre principal ===
  doc.setFontSize(28);
  doc.setTextColor('#6c5b7b');
  doc.setFont('times', 'bolditalic');
  doc.text('Certificate of Appreciation', pageWidth / 2, 100, { align: 'center' });

  // === Ligne décorative ===
  doc.setDrawColor('#6c5b7b');
  doc.setLineWidth(2);
  doc.line(margin, 120, pageWidth - margin, 120);

  let y = 160;

  // === Sous-titre ===
  doc.setFontSize(16);
  doc.setFont('times', 'italic');
  doc.setTextColor('#333');
  doc.text('This certificate is proudly presented to', pageWidth / 2, y, { align: 'center' });

  // === Nom étudiant ===
  y += 40;
  doc.setFontSize(22);
  doc.setFont('times', 'bold');
  doc.setTextColor('#000');
  doc.text(studentName || '_________________________', pageWidth / 2, y, { align: 'center' });

  // === Score et message ===
  y += 50;
  doc.setFontSize(14);
  doc.setFont('times', 'normal');
  doc.setTextColor('#444');

  const scoreMessage = `For successfully completing the quiz with a score of ${this.score} / ${this.questions.length}`;
  const percentage = `(${this.getPercentage().toFixed(2)}%).`;
  const appreciation = 'We appreciate your dedication and effort during the training.';

  doc.text(scoreMessage + ' ' + percentage, pageWidth / 2, y, { align: 'center' });
  y += 25;
  doc.text(appreciation, pageWidth / 2, y, { align: 'center' });

  // === Remerciements ===
  y += 50;
  const thanksText =
    'Your commitment to learning and excellence is truly commendable. Keep up the great work!';
  const splitThanks = doc.splitTextToSize(thanksText, pageWidth - 2 * margin);
  doc.text(splitThanks, margin, y);
  y += splitThanks.length * 18;

  // === Date ===
  const formattedDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  doc.setFontSize(12);
  doc.setTextColor('#555');
  doc.text(`Date: ${formattedDate}`, margin, pageHeight - 100);

  // === Signature ===
  const signatureX = pageWidth - margin - 180;
  const signatureY = pageHeight - 130;

  doc.setFont('times', 'bolditalic');
  doc.setFontSize(14);
  doc.setTextColor('#6c5b7b');
  doc.text('LMS Platform', signatureX + 90, signatureY + 20, { align: 'center' });

  doc.setDrawColor('#6c5b7b');
  doc.setLineWidth(1);
  doc.line(signatureX, signatureY + 40, signatureX + 180, signatureY + 40);

  // Signature décorative stylisée (courbe simple)
  doc.setDrawColor('#6c5b7b');
  doc.setLineWidth(1.5);
  doc.curveTo(
    signatureX + 10,
    signatureY + 30,
    signatureX + 60,
    signatureY + 10,
    signatureX + 130,
    signatureY + 45
  );

  // === Export ===
  doc.save('certificate_of_appreciation.pdf');
}



  private shuffleOptions<T>(arr: T[]): T[] {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

}

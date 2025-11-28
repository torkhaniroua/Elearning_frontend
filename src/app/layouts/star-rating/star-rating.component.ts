import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-star-rating',
  templateUrl: './star-rating.component.html',
  styleUrls: ['./star-rating.component.css']
})
export class StarRatingComponent {
  @Input() rating: number = 0;
  @Output() ratingChange = new EventEmitter<number>();;

  stars: number[] = Array(5).fill(0).map((_, i) => i);

    setRating(newRating: number) {
    this.rating = newRating;
    this.ratingChange.emit(this.rating);  // Notify parent
  }
}

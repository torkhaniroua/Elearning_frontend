import { Component, OnInit } from '@angular/core';
import { GoPremService } from 'src/app/services/go-prem.service';

@Component({
  selector: 'app-payment',
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css']
})
export class PaymentComponent implements OnInit {


  ngOnInit(): void {
  }

  payment: any = {
    amount: 0,
    cardType: '',
    cardNumber: '',
    expiryDate: '',
    receiptDate: '',
    paymentMethod: ''
  };

  constructor(private paymentService: GoPremService) {}

  onSubmit(): void {
    this.paymentService.makePayment(this.payment).subscribe({
      next: data => {
        alert('Payment successful!');
      },
      error: err => {
        console.error(err);
        alert('Payment failed!');
      }
    });
  }
}


import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Payment {
  paymentId: number;
  billId: number;
  amount: number;
  paymentDate: string;
  // ... các trường khác nếu cần
}

@Injectable({ providedIn: 'root' })
export class PaymentService {
  private apiUrl = '/api/Payment';

  constructor(private http: HttpClient) { }

  getPayments(): Observable<Payment[]> {
    return this.http.get<Payment[]>(this.apiUrl);
  }

  getPaymentsByBill(billId: number): Observable<Payment[]> {
    return this.http.get<Payment[]>(`${this.apiUrl}/bill/${billId}`);
  }

  addPayment(payment: Partial<Payment>): Observable<Payment> {
    return this.http.post<Payment>(this.apiUrl, payment);
  }
}

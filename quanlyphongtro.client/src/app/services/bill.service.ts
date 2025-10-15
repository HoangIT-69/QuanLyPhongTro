import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Payment } from './payment.service';
import { Contract } from './contract.service';


export interface Bill {
  billId: number;
  contractId: number;
  contract?: Contract;
  billType: string;
  oldIndex?: number;
  newIndex?: number;
  amount: number;
  billMonth: number;
  billYear: number;
  status: string;
  createdAt: string;
}

@Injectable({ providedIn: 'root' })
export class BillService {
  private apiUrl = '/api/Bill';

  constructor(private http: HttpClient) { }

  getBills(): Observable<Bill[]> {
    return this.http.get<Bill[]>(this.apiUrl);
  }

  getBill(id: number): Observable<Bill> {
    return this.http.get<Bill>(`${this.apiUrl}/${id}`);
  }

  addBill(bill: Partial<Bill>): Observable<Bill> {
    return this.http.post<Bill>(this.apiUrl, bill);
  }

  updateBill(id: number, bill: Partial<Bill>): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, bill);
  }

  deleteBill(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}

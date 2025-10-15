import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


export interface Contract {
  contractId: number;
  roomId: number;
  room: any; // Có thể tạo interface Room nếu muốn
  tenantId: number;
  tenant: any; // Có thể tạo interface Tenant nếu muốn
  startDate: string;
  endDate?: string;
  deposit: number;
  status: string;
  createdAt: string;
}

@Injectable({ providedIn: 'root' })
export class ContractService {
  private apiUrl = '/api/Contract';

  constructor(private http: HttpClient) { }

  getContracts(): Observable<Contract[]> {
    return this.http.get<Contract[]>(this.apiUrl);
  }

  addContract(contract: any): Observable<Contract> {
    return this.http.post<Contract>(this.apiUrl, contract);
  }

  updateContract(id: number, contract: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, contract);
  }

  deleteContract(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}

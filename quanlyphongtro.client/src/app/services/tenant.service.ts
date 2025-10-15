import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from './user.service'

export interface Tenant {
  tenantId: number;
  userId?: number;
  user?: User;
  fullName: string;
  phone: string;
  email: string;
  identityNumber: string;
  address: string;
  gender: string;
  dateOfBirth: string;
  createdAt: string;
}

@Injectable({ providedIn: 'root' })
export class TenantService {
  private apiUrl = '/api/Tenant';

  constructor(private http: HttpClient) { }

  getTenants(): Observable<Tenant[]> {
    return this.http.get<Tenant[]>(this.apiUrl);
  }

  getTenant(id: number): Observable<Tenant> {
    return this.http.get<Tenant>(`${this.apiUrl}/${id}`);
  }

  addTenant(tenant: Partial<Tenant>): Observable<Tenant> {
    return this.http.post<Tenant>(this.apiUrl, tenant);
  }

  updateTenant(id: number, tenant: Partial<Tenant>): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, tenant);
  }

  deleteTenant(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface UserRequest {
  userName: string;
  password: string; // FE gửi password, backend sẽ hash
  fullName: string;
  email: string;
  phone: string;
}
export interface User {
  userId: number;
  userName: string;
  fullName: string;
  email: string;
  phone: string;
  status?: boolean;
  createdAt?: string;
  passwordHash?: string;
}

@Injectable({ providedIn: 'root' })
export class UserService {
  private apiUrl = '/api/User';

  constructor(private http: HttpClient) { }

  addUser(user: UserRequest): Observable<User> {
    return this.http.post<User>(this.apiUrl, user);
  }
}


import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  standalone: true, // hoặc mặc định không cần ghi cũng là true
  imports: [CommonModule, FormsModule]
})
export class LoginComponent {
  username = '';
  password = '';
  isLoading = false;
  errorMessage = '';

  constructor(private http: HttpClient, private router: Router) { }

  
  onSubmit() {
    this.isLoading = true;
    this.errorMessage = '';

    this.http.post<any>('https://localhost:7214/api/Auth/login', {
      username: this.username,
      password: this.password
    }).subscribe({
      next: (res) => {
        localStorage.setItem('token', res.token);
        localStorage.setItem('roles', JSON.stringify(res.roles)); // Lưu roles vào localStorage

        // Điều hướng theo vai trò
        if (res.roles.includes('Admin') || res.roles.includes('Owner')) {
          this.router.navigate(['/admin-dashboard']);
        } else if (res.roles.includes('Tenant')) {
          this.router.navigate(['/tenant-dashboard']);
        } else {
          this.router.navigate(['/']);
        }
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Đăng nhập thất bại!';
        this.isLoading = false;
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }
}

import { Component, OnInit } from '@angular/core';
import { TenantService, Tenant } from '../../services/tenant.service';
import { UserService, User, UserRequest } from '../../services/user.service';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDialogModule } from '@angular/material/dialog';

@Component({
  selector: 'app-tenant-management',
  templateUrl: './tenant-management.component.html',
  styleUrls: ['./tenant-management.component.css'],
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    FormsModule,
    MatCardModule,
    MatSelectModule,
    MatFormFieldModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatDialogModule
  ]
})
export class TenantManagementComponent implements OnInit {
  tenants: Tenant[] = [];
  displayedColumns = [
    'fullName', 'phone', 'email', 'identityNumber', 'address', 'gender', 'dateOfBirth', 'createdAt', 'actions'
  ];

  // Thống kê
  totalTenants = 0;
  maleTenants = 0;
  femaleTenants = 0;

  // Form
  isEdit = false;
  showForm = false;
  formTenant: Partial<Tenant> = {};
  formUser: Partial<UserRequest> = {};

  errorMessage = '';

  // User info popup
  showUserInfo = false;
  selectedUser: User | null = null;

  constructor(
    private tenantService: TenantService,
    private userService: UserService
  ) { }

  ngOnInit(): void {
    this.loadTenants();
  }

  loadTenants() {
    this.tenantService.getTenants().subscribe({
      next: tenants => {
        this.tenants = tenants;
        this.totalTenants = tenants.length;
        this.maleTenants = tenants.filter(t => t.gender === 'Nam').length;
        this.femaleTenants = tenants.filter(t => t.gender === 'Nữ').length;
      },
      error: err => this.errorMessage = 'Không thể tải danh sách tenant'
    });
  }

  openAddTenant() {
    this.isEdit = false;
    this.formTenant = {
      fullName: '',
      phone: '',
      email: '',
      identityNumber: '',
      address: '',
      gender: '',
      dateOfBirth: ''
    };
    this.formUser = {
      userName: '',
      password: '',
      fullName: '',
      email: '',
      phone: ''
    };
    this.showForm = true;
    this.errorMessage = '';
  }

  openEditTenant(tenant: Tenant) {
    this.isEdit = true;
    this.formTenant = { ...tenant };
    if (this.formTenant.dateOfBirth) {
      this.formTenant.dateOfBirth = this.formTenant.dateOfBirth.substring(0, 10);
    }
    this.showForm = true;
    this.errorMessage = '';
  }

  saveTenant() {
    if (!this.formTenant.fullName || !this.formTenant.phone || !this.formTenant.email) {
      this.errorMessage = 'Vui lòng nhập đầy đủ Họ tên, SĐT, Email!';
      return;
    }

    if (!this.isEdit) {
      if (!this.formUser.userName || !this.formUser.password || !this.formUser.email || !this.formUser.phone) {
        this.errorMessage = 'Vui lòng nhập đầy đủ thông tin tài khoản!';
        return;
      }
      this.userService.addUser(this.formUser as UserRequest).subscribe({
        next: (user) => {
          this.formTenant.userId = user.userId;
          this.tenantService.addTenant(this.formTenant).subscribe({
            next: () => {
              this.showForm = false;
              this.loadTenants();
            },
            error: err => this.errorMessage = 'Thêm tenant thất bại'
          });
        },
        error: err => this.errorMessage = 'Tạo tài khoản user thất bại'
      });
    } else {
      this.tenantService.updateTenant(this.formTenant.tenantId!, this.formTenant).subscribe({
        next: () => {
          this.showForm = false;
          this.loadTenants();
        },
        error: err => this.errorMessage = 'Cập nhật tenant thất bại'
      });
    }
  }

  deleteTenant(tenant: Tenant) {
    if (confirm(`Bạn có chắc muốn xóa tenant ${tenant.fullName}?`)) {
      this.tenantService.deleteTenant(tenant.tenantId).subscribe({
        next: () => this.loadTenants(),
        error: err => this.errorMessage = 'Xóa tenant thất bại. Có thể tenant này đang có hợp đồng liên quan.'
      });
    }
  }

  cancelForm() {
    this.showForm = false;
    this.errorMessage = '';
  }

  // Hiển thị thông tin user khi click vào tenant
  showUserDetail(tenant: Tenant) {
    if (tenant.user) {
      this.selectedUser = tenant.user;
      this.showUserInfo = true;
    } else {
      this.errorMessage = 'Khách thuê này chưa có tài khoản!';
    }
  }

  closeUserInfo() {
    this.showUserInfo = false;
    this.selectedUser = null;
  }
}

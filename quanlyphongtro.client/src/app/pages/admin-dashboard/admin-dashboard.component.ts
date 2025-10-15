import { Component } from '@angular/core';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { CommonModule } from '@angular/common';
import { DashboardOverviewComponent } from '../../components/dashboard-overview/dashboard-overview.component';
import { RoomManagementComponent } from '../../components/room-management/room-management.component';
import { ContractManagementComponent } from '../../components/contract-management/contract-management.component';
import { TenantManagementComponent } from '../../components/tenant-management/tenant-management.component';
import { BillManagementComponent } from '../../components/bill-management/bill-management.component';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css'],
  standalone: true,
  imports: [
    CommonModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    MatToolbarModule,
    MatButtonModule,
    MatMenuModule,
    DashboardOverviewComponent,
    RoomManagementComponent,
    ContractManagementComponent,
    TenantManagementComponent,
    BillManagementComponent
  ]
})
export class AdminDashboardComponent {
  menu = [
    { label: 'TỔNG QUAN', icon: 'dashboard', route: 'overview' },
    { label: 'QUẢN LÝ PHÒNG', icon: 'meeting_room', route: 'rooms' },
    { label: 'HỢP ĐỒNG THUÊ', icon: 'assignment', route: 'contracts' },
    { label: 'KHÁCH THUÊ', icon: 'people', route: 'tenants' },
    { label: 'HÓA ĐƠN', icon: 'receipt', route: 'bills' },
    { label: 'THANH TOÁN', icon: 'payments', route: 'payments' },
    { label: 'THÔNG BÁO', icon: 'notifications', route: 'notifications' },
    { label: 'THỐNG KÊ', icon: 'bar_chart', route: 'statistics' }
  ];
  selectedMenu = 'overview';
  userName = localStorage.getItem('fullName') || 'Admin';

  selectMenu(route: string) {
    this.selectedMenu = route;
    console.log('Selected menu:', this.selectedMenu);
  }

  viewProfile() { /* Mở dialog hoặc chuyển trang thông tin tài khoản */ }
  changeProfile() { /* Mở dialog đổi thông tin */ }
  changePassword() { /* Mở dialog đổi mật khẩu */ }
  logout() {
    localStorage.clear();
    window.location.href = '/login';
  }
}

import { Component, OnInit } from '@angular/core';
import { BillService } from '../../services/bill.service';
import { Payment,PaymentService } from '../../services/payment.service';
import { Bill} from '../../services/bill.service';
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

@Component({
  selector: 'app-bill-management',
  templateUrl: './bill-management.component.html',
  styleUrls: ['./bill-management.component.css'],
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
    MatNativeDateModule
  ]
})

export class BillManagementComponent implements OnInit {
  bills: Bill[] = [];
  displayedColumns = [
    'billId', 'roomName', 'tenantName', 'billType', 'oldIndex', 'newIndex', 'amount', 'billDate', 'status', 'createdAt', 'actions'
  ];

  showForm = false;
  isEdit = false;
  formBill: Partial<Bill> = {};
  errorMessage = '';

  // Payment
  showPayments = false;
  payments: Payment[] = [];
  selectedBillId: number | null = null;

  constructor(
    private billService: BillService,
    private paymentService: PaymentService
  ) { }

  ngOnInit(): void {
    this.loadBills();
  }

  paidBills = 0;
  unpaidBills = 0;

  loadBills() {
    this.billService.getBills().subscribe({
      next: bills => {
        this.bills = bills;
        this.paidBills = bills.filter(b => b.status === 'Paid').length;
        this.unpaidBills = bills.filter(b => b.status !== 'Paid').length;
      },
      error: err => this.errorMessage = 'Không thể tải danh sách hóa đơn'
    });
  
  }

  openAddBill() {
    this.isEdit = false;
    this.formBill = {};
    this.showForm = true;
    this.errorMessage = '';
  }

  openEditBill(bill: Bill) {
    this.isEdit = true;
    this.formBill = { ...bill };
    this.showForm = true;
    this.errorMessage = '';
  }

  saveBill() {
    if (this.isEdit && this.formBill.billId) {
      this.billService.updateBill(this.formBill.billId, this.formBill).subscribe({
        next: () => {
          this.showForm = false;
          this.loadBills();
        },
        error: err => this.errorMessage = 'Cập nhật hóa đơn thất bại'
      });
    } else {
      this.billService.addBill(this.formBill).subscribe({
        next: () => {
          this.showForm = false;
          this.loadBills();
        },
        error: err => this.errorMessage = 'Thêm hóa đơn thất bại'
      });
    }
  }

  deleteBill(bill: Bill) {
    if (confirm(`Bạn có chắc muốn xóa hóa đơn #${bill.billId}?`)) {
      this.billService.deleteBill(bill.billId).subscribe({
        next: () => this.loadBills(),
        error: err => this.errorMessage = 'Xóa hóa đơn thất bại'
      });
    }
  }

  // Payment
  openPayments(bill: Bill) {
    this.selectedBillId = bill.billId;
    this.paymentService.getPaymentsByBill(bill.billId).subscribe({
      next: payments => {
        this.payments = payments;
        this.showPayments = true;
      },
      error: err => this.errorMessage = 'Không thể tải danh sách thanh toán'
    });
  }

  closePayments() {
    this.showPayments = false;
    this.payments = [];
    this.selectedBillId = null;
  }
}

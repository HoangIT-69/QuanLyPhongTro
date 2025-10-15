import { Component, OnInit } from '@angular/core';
import { ContractService, Contract } from '../../services/contract.service';
import { RoomService, Room } from '../../services/room.service';
import { TenantService, Tenant } from '../../services/tenant.service';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

@Component({
  selector: 'app-contract-management',
  templateUrl: './contract-management.component.html',
  styleUrls: ['./contract-management.component.css'],
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatSelectModule,
    FormsModule,
    MatCardModule,
    MatDatepickerModule,
    MatNativeDateModule
  ]
})
export class ContractManagementComponent implements OnInit {
  contracts: Contract[] = [];
  rooms: Room[] = [];
  tenants: Tenant[] = [];
  displayedColumns = [
    'room', 'tenant', 'startDate', 'endDate', 'deposit', 'status', 'actions'
  ];

  // Thống kê
  totalContracts = 0;
  activeContracts = 0;
  endedContracts = 0;

  // Form
  isEdit = false;
  showForm = false;
  formContract: any = {};

  constructor(
    private contractService: ContractService,
    private roomService: RoomService,
    private tenantService: TenantService
  ) { }

  ngOnInit(): void {
    this.loadContracts();
    this.roomService.getRooms().subscribe(r => this.rooms = r);
    this.tenantService.getTenants().subscribe(t => this.tenants = t);
  }

  loadContracts() {
    this.contractService.getContracts().subscribe(contracts => {
      this.contracts = contracts;
      this.totalContracts = contracts.length;
      this.activeContracts = contracts.filter(c => c.status === 'Active').length;
      this.endedContracts = contracts.filter(c => c.status === 'Ended').length;
    });
  }

  openAddContract() {
    this.isEdit = false;
    this.formContract = {
      roomId: null,
      tenantId: null,
      startDate: '',
      endDate: '',
      deposit: 0,
      status: 'Active'
    };
    this.showForm = true;
  }

  openEditContract(contract: Contract) {
    this.isEdit = true;
    this.formContract = { ...contract };
    this.showForm = true;
  }

  saveContract() {
    if (this.isEdit && this.formContract.contractId) {
      this.contractService.updateContract(this.formContract.contractId, this.formContract).subscribe(() => {
        this.showForm = false;
        this.loadContracts();
      });
    } else {
      const newContract = {
        roomId: this.formContract.roomId,
        tenantId: this.formContract.tenantId,
        startDate: this.formContract.startDate,
        endDate: this.formContract.endDate,
        deposit: this.formContract.deposit,
        status: this.formContract.status
      };
      this.contractService.addContract(newContract).subscribe(() => {
        this.showForm = false;
        this.loadContracts();
      });
    }
  }

  deleteContract(contract: Contract) {
    if (confirm(`Bạn có chắc muốn xóa hợp đồng này?`)) {
      this.contractService.deleteContract(contract.contractId).subscribe(() => {
        this.loadContracts();
      });
    }
  }

  cancelForm() {
    this.showForm = false;
  }
}

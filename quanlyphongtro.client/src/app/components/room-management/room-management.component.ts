import { Component, OnInit } from '@angular/core';
import { RoomService, Room } from '../../services/room.service';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-room-management',
  templateUrl: './room-management.component.html',
  styleUrls: ['./room-management.component.css'],
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    FormsModule,
    MatCardModule,
    MatSelectModule
  ]
})
export class RoomManagementComponent implements OnInit {
  rooms: Room[] = [];
  displayedColumns = [
    'roomCode', 'roomName', 'area', 'price', 'status', 'description', 'floor', 'actions'
  ];

  // Thống kê
  totalRooms = 0;
  availableRooms = 0;
  rentedRooms = 0;

  // Form
  isEdit = false;
  showForm = false;
  formRoom: Partial<Room> = {};

  constructor(private roomService: RoomService) { }

  ngOnInit(): void {
    this.loadRooms();
  }

  loadRooms() {
    this.roomService.getRooms().subscribe(rooms => {
      this.rooms = rooms;
      this.totalRooms = rooms.length;
      this.availableRooms = rooms.filter(r => r.status === 'Available').length;
      this.rentedRooms = rooms.filter(r => r.status === 'Rented').length;
    });
  }

  openAddRoom() {
    this.isEdit = false;
    this.formRoom = {
      roomCode: '',
      roomName: '',
      area: 0,
      price: 0,
      status: 'Available',
      description: '',
      floor: 1
    };
    this.showForm = true;
  }

  openEditRoom(room: Room) {
    this.isEdit = true;
    this.formRoom = { ...room };
    this.showForm = true;
  }

  saveRoom() {
    if (this.isEdit && this.formRoom.roomId) {
      this.roomService.updateRoom(this.formRoom.roomId, this.formRoom as Room).subscribe(() => {
        this.showForm = false;
        this.loadRooms();
      });
    } else {
      // Chỉ gửi các trường cần thiết khi thêm mới
      const newRoom = {
        roomCode: this.formRoom.roomCode,
        roomName: this.formRoom.roomName,
        area: this.formRoom.area,
        price: this.formRoom.price,
        status: this.formRoom.status,
        description: this.formRoom.description,
        floor: this.formRoom.floor
      };
      this.roomService.addRoom(newRoom as Room).subscribe(() => {
        this.showForm = false;
        this.loadRooms();
      });
    }
  }

  deleteRoom(room: Room) {
    if (confirm(`Bạn có chắc muốn xóa phòng ${room.roomName}?`)) {
      this.roomService.deleteRoom(room.roomId).subscribe(() => {
        this.loadRooms();
      });
    }
  }

  cancelForm() {
    this.showForm = false;
  }
}

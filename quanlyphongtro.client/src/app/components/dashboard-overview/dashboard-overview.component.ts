import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { RoomService, Room } from '../../services/room.service';

@Component({
  selector: 'app-dashboard-overview',
  templateUrl: './dashboard-overview.component.html',
  styleUrls: ['./dashboard-overview.component.css'],
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule]
})
export class DashboardOverviewComponent {
  emptyRooms = 0;
  activeContracts = 0;
  revenueThisMonth = 0;

  constructor(private roomService: RoomService) { }

  ngOnInit(): void {
    this.roomService.getRooms().subscribe((rooms: Room[]) => {
      this.emptyRooms = rooms.filter(r => r.status === 'Available').length;
    });
   
  }
}


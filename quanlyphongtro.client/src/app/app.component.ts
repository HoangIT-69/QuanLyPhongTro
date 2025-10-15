import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  standalone: false // <-- thêm dòng này!
})
export class AppComponent {
  title = 'Quản lý phòng trọ';
}

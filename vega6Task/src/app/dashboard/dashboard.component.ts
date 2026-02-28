import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  user: any;
  constructor(private auth: AuthService) { }

  ngOnInit(): void {
    this.auth.getCurrentUser().subscribe(res => {
      this.user = res.profileImage;
    });
  }
  
}

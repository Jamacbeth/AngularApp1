import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UserCardComponent } from './components/user-card/user-card.component';
import { UserStatusComponent } from './components/user-status/user-status.component';
import { UserBioComponent } from './components/user-bio/user-bio.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    UserCardComponent,
    UserStatusComponent,
    UserBioComponent
],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  user = {
    name: 'Alex',
    age: 24,
    profilePictureUrl: 'https://img.freepik.com/free-vector/cute-boy-standing-position-showing-thumb_96037-450.jpg',
    bio: 'Full-stack developer • Coffee lover • Learning Angular right now!',
    isOnline: true,
    location: 'Toronto,canada',
    joinDate: 'Feb 2024'
  
  };

  updateStatus(newStatus: boolean): void {
    this.user.isOnline = newStatus;
  }

  updateBio(newBio: string): void {
    this.user.bio = newBio;
  }
}
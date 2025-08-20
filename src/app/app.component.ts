import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginComponent } from './login/login.component';
import { MovieListComponent } from './movie-list/movie-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, LoginComponent, MovieListComponent],
  template: `
    <ng-container *ngIf="!isLoggedIn; else showMovies">
      <app-login (loggedIn)="handleLogin($event)"></app-login>
    </ng-container>

    <ng-template #showMovies>
      <app-movie-list [username]="username"></app-movie-list>
    </ng-template>
  `
})
export class AppComponent {
  isLoggedIn = false;
  username = '';

  handleLogin(user: string) {
    this.username = user;
    this.isLoggedIn = true;
  }
}

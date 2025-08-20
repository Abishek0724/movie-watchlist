import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  @Output() loggedIn = new EventEmitter<string>();
  username = '';
  password = '';

  onLogin() {
    if (!this.username || !this.password) {
      alert('Please enter username and password');
      return;
    }
    this.loggedIn.emit(this.username);
  }
}

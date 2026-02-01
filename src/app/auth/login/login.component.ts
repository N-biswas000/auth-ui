import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import {
  NbInputModule,
  NbButtonModule,
  NbCardModule,
  NbIconModule,
  NbSpinnerModule,
  NbLayoutModule,
  NbFormFieldModule,
} from '@nebular/theme';

import { AuthService } from '../auth.service';

@Component({
  standalone: true,
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  imports: [
    CommonModule,
    FormsModule,
    NbLayoutModule,
    NbCardModule,
    NbFormFieldModule,
    NbInputModule,
    NbButtonModule,
    NbIconModule,
    NbSpinnerModule,
  ],
})
export class LoginComponent {

  email = '';
  loading = false;

  constructor(private auth: AuthService, private router: Router) {}

  sendOtp() {
    this.loading = true;

    this.auth.sendOtp(this.email).subscribe({
      next: () => {
        this.router.navigate(['/otp'], {
          queryParams: { email: this.email },
        });
      },
      error: () => {
        this.loading = false;
      },
    });
  }
}

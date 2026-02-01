import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';

import {
  NbCardModule,
  NbButtonModule,
  NbLayoutModule,
  NbUserModule,
  NbIconModule,
} from '@nebular/theme';

import { AuthService } from '../auth/auth.service';

@Component({
  standalone: true,
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  imports: [
    CommonModule,
    NbLayoutModule,
    NbCardModule,
    NbButtonModule,
    NbUserModule,
    NbIconModule,
  ],
})
export class DashboardComponent implements OnInit {

  role = '';
  username = '';

  constructor(
    public auth: AuthService,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

 ngOnInit(): void {

  if (isPlatformBrowser(this.platformId)) {
    this.role = this.auth.getRole();
    this.username = this.extractEmailFromToken();
    this.auth.startSessionTimer();
  }
}

  logout() {
    this.auth.logout();
  }

private extractEmailFromToken(): string {

  if (!isPlatformBrowser(this.platformId)) return '';

  const token = localStorage.getItem('accessToken');
  if (!token) return '';

  const payload = JSON.parse(atob(token.split('.')[1]));
  return payload.sub || '';
}

}

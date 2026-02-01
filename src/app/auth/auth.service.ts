import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';


@Injectable({ providedIn: 'root' })
export class AuthService {

  private API = 'http://localhost:8080/auth';
  private sessionTimer: any;

  constructor(private http: HttpClient, private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  sendOtp(email: string) {
    return this.http.post(`${this.API}/send-otp`, {
      identifier: email,
      channel: 'EMAIL'
    });
  }

  verifyOtp(email: string, otp: string) {
    return this.http.post<any>(`${this.API}/verify-otp`, {
      identifier: email,
      otp
    });
  }

storeTokens(access: string, refresh: string) {
  if (isPlatformBrowser(this.platformId)) {
    localStorage.setItem('accessToken', access);
    localStorage.setItem('refreshToken', refresh);
    this.startSessionTimer();
  }
}

  refreshToken() {
    return this.http.post<any>(`${this.API}/refresh-token`, {
      refreshToken: localStorage.getItem('refreshToken')
    });
  }

getRole(): string {

  if (!isPlatformBrowser(this.platformId)) {
    return '';
  }

  const token = localStorage.getItem('accessToken');
  if (!token) return '';

  const decoded: any = jwtDecode(token);
  return decoded.role || '';
}


logout(auto = false) {

  if (isPlatformBrowser(this.platformId)) {
    const token = localStorage.getItem('refreshToken');

    if (token) {
      this.http.post(`${this.API}/logout`, { refreshToken: token }).subscribe();
    }

    localStorage.clear();
    clearTimeout(this.sessionTimer);
  }

  this.router.navigate(['/login']);
}


 isLoggedIn(): boolean {
  if (isPlatformBrowser(this.platformId)) {
    return !!localStorage.getItem('accessToken');
  }
  return false;
}


  // 🔥 SESSION TIMER (180s popup trigger)
  startSessionTimer() {
    clearTimeout(this.sessionTimer);

    this.sessionTimer = setTimeout(() => {
      this.showSessionPopup();
    }, 1000 * 60 * 12); // example: 12 min before expiry
  }

  showSessionPopup() {
    // handled via SessionDialogComponent
  }
}

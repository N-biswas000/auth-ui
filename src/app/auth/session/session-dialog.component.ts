
import { Component } from "@angular/core";
import { NbDialogRef, NbDialogModule, NbButtonModule } from "@nebular/theme";
import { AuthService } from "../auth.service";

@Component({
  standalone: true,
  selector: 'app-session-dialog',
  templateUrl: './session-dialog.component.html',
  imports: [NbDialogModule, NbButtonModule]
})
export class SessionDialogComponent {

  timer = 180;
  interval: any;

  constructor(
    protected dialogRef: NbDialogRef<SessionDialogComponent>,
    private auth: AuthService
  ) {
    this.interval = setInterval(() => {
      this.timer--;
      if (this.timer === 0) {
        this.auth.logout(true);
        this.dialogRef.close();
      }
    }, 1000);
  }

  continueSession() {
    clearInterval(this.interval);
    this.auth.refreshToken().subscribe(res => {
      localStorage.setItem('accessToken', res.accessToken);
      this.auth.startSessionTimer();
      this.dialogRef.close();
    });
  }

  logout() {
    clearInterval(this.interval);
    this.auth.logout();
    this.dialogRef.close();
  }
}


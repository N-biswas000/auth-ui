import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { NbInputModule, NbButtonModule, NbLayoutModule, NbCardModule } from "@nebular/theme";
import { ActivatedRoute, Router } from "@angular/router";
import { AuthService } from "../auth.service";

@Component({
  standalone: true,
  selector: 'app-otp',
  templateUrl: './otp.component.html',
  imports: [CommonModule, FormsModule, NbInputModule, NbButtonModule, NbLayoutModule, NbCardModule]
})
export class OtpComponent {

  otp = '';
  email = '';

  constructor(
    private auth: AuthService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.email = this.route.snapshot.queryParamMap.get('email')!;
  }

  verify() {
    this.auth.verifyOtp(this.email, this.otp).subscribe(res => {
      this.auth.storeTokens(res.accessToken, res.refreshToken);
      this.router.navigate(['/dashboard']);
    });
  }
}

import { Component, signal, inject, effect } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';
import { Register } from '../register/register';
import { login } from '../login/login';
import { AuthService } from '../services/auth-service';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Register, login],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('aplicatie-mouse');
  private authService = inject(AuthService);
  private router = inject(Router);
  constructor() {
    // This effect watches the signal automatically
    effect(() => {
      // If the signal becomes true, trigger the redirect!
      if (this.authService.isLoggedIn() === true) {
        console.log("Root app detected login! Redirecting...");
        this.router.navigate(['/control']);
      }
    });
  }
}

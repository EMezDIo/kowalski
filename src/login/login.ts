import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';

import { Router } from '@angular/router';

import { AuthService } from '../services/auth-service';


@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class login {
  
  loggedin:boolean = false;
  private http = inject(HttpClient);
  private router = inject(Router);
  private authService = inject(AuthService);


  loginErrorMsg = signal('');


  login(username: string, psw: string){
    
    const credentials = {
      username: username,
      password: psw
    };
    this.loginErrorMsg.set('');
    const backendURL = 'http://localhost:3000/api/login';
    this.http.post(backendURL, credentials).subscribe({
      next:(response:any)=>{
        console.log("logged in successfully");
        this.authService.isLoggedIn.set(true);
      },
      error:(error:any)=>{
        console.log("login failed" + " " + error);
        this.loginErrorMsg.set(error.error.detail);
      }   
    })
  }

  register(){
    this.router.navigate(['/register']);
  }

}

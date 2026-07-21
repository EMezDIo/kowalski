import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';

import { Router } from '@angular/router';

import { AuthService } from '../services/auth-service';
import { AppConfig } from '../../variables';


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
  private appConfig = new AppConfig();



  loginErrorMsg = signal('');


  login(username: string, psw: string){
    
    const credentials = {
      username: username,
      password: psw
    };
    this.loginErrorMsg.set('');
    const backendURL = 'http://' + this.appConfig.BACKEND_IP + ':' + this.appConfig.BACKEND_PORT + '/api/login';
    //const backendURL = 'http://127.0.0.1:3000/api/login';
    console.log(backendURL);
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

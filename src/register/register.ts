import { Component } from '@angular/core';

@Component({
  selector: 'app-register',
  imports: [],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  pswNotMatch:string = '';

  register(username: string, password:string, rPassword:string, email: string){
    if(password != rPassword){
      this.pswNotMatch = "Passwords do not match!";
    }else if (password == rPassword){
      this.pswNotMatch = "";
      
      //TODO: sa se faca un check cu un server adica un api care verifica daca userul exista, daca da sa apaara o pagina de login daca nu sa il logheze automat si il bage in pagina urmatoare
    }
  }
}

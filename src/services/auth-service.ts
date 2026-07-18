import { Injectable, signal, Service } from '@angular/core';

@Injectable({
    providedIn: 'root'
})

@Service()
export class AuthService {
    isLoggedIn = signal(false);

    login() {
        this.isLoggedIn.set(true);
    }
}

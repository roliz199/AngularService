import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { Auth } from '../../services/auth';


@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.html',
  styleUrl: './login.css',

    imports: [
    CommonModule,
    FormsModule
  ],


})

export class Login {

  private authService = inject(Auth);
  private router = inject(Router);

  usuario = '';
  password = '';

  login() {
    const request = {
    USER: this.usuario,
    PASSWORD: this.password
  };

    this.authService.login(request)  
  .subscribe({

      next: (response: any) => {     
        localStorage.setItem(
        'token',
      response.token
  );

  this.router.navigate([
    '/dashboard'
  ]);

    },

    error: error => {

      alert('Usuario o contraseña incorrectos');

    }

  });

  }

}

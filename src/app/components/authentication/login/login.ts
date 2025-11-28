import { Component, Renderer2 } from '@angular/core';
import { Router } from '@angular/router';
import { Authentication } from '../../../services/authentication';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class Login {

  errorMsg = ''; 

  constructor(
    private renderer: Renderer2,
    private authenticationService: Authentication,
    private router: Router
  ) {}

  onLogin(form: any): void {
    this.authenticationService.login(form.value).subscribe({
      next: (res: any) => {

        
        localStorage.setItem('accessToken', res.accessToken);

        
        localStorage.setItem('usuarioNombre', res.user.nombre);
        localStorage.setItem('usuarioCorreo', res.user.correo);
        localStorage.setItem('usuarioRol', res.user.rol);

        
        this.router.navigateByUrl('/plan');
      },

      error: (err) => {
        this.errorMsg = err.error?.error || 'Error al iniciar sesión';
      }
    });
  }

  goToRegister(event: Event) {
    event.preventDefault();
    this.router.navigate(['/register']);    
  }

  goToHome(event: Event) {
    event.preventDefault();
    this.router.navigate(['/']);
  }
}

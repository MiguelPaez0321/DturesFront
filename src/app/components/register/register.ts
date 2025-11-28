import { Component, Renderer2, ElementRef, ViewChild, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-register',
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class Register implements OnInit {

  @ViewChild('usuarioInput') usuarioInput!: ElementRef;
  @ViewChild('correoInput') correoInput!: ElementRef;
  @ViewChild('claveInput') claveInput!: ElementRef;

  constructor(
    private renderer: Renderer2,
    private http: HttpClient,
    public router: Router 
  ) { }

  ngOnInit() {
    
    this.renderer.removeClass(document.body, 'bg-gradient-primary');
  }


  registerUser(event: Event) {
    event.preventDefault();

    const usuario = this.usuarioInput.nativeElement.value.trim();
    const correo = this.correoInput.nativeElement.value.trim();
    const clave = this.claveInput.nativeElement.value;

    if (!usuario || !correo || !clave) {
      alert('Por favor completa todos los campos.');
      return;
    }

    const payload = { usuario, correo, clave, rol: 1 };
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });

    this.http.post('http://localhost:3000/api/signup', payload, { headers })
      .subscribe({
        next: () => {
          alert('Usuario registrado correctamente!');
          this.router.navigate(['/login']);
        },
        error: (err) => {
          console.error(err);
          if (err.error && err.error.error) {
            alert(err.error.error);
          } else {
            alert('Ocurrió un error al registrar el usuario.');
          }
        }
      });
  }

 
  goToLogin(event: Event) {
    event.preventDefault();               
    this.router.navigate(['/login']);    
  }

  goToHome(event: Event) {
    event.preventDefault();
    this.router.navigate(['/']);          
  }
}

import { Component, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './menu.html',
  styleUrls: ['./menu.css'],
  encapsulation: ViewEncapsulation.None
})
export class Menu {
  title = 'Planes';
  user: string = '';

  constructor() {
    this.user = localStorage.getItem('usuarioNombre') || 'Usuario';
  }
}

import { Component, Renderer2, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-homei',
  templateUrl: './homei.html',
  styleUrls: ['./homei.css'],
})
export class Homei implements AfterViewInit {

  constructor(private renderer: Renderer2) {}

  ngOnInit() {
    // Quita fondo azul si existe
    this.renderer.removeClass(document.body, 'bg-gradient-primary');
  }

  ngAfterViewInit() {
    const video = document.getElementById('bg-video') as HTMLVideoElement;

    if (video) {
      video.muted = true;        
      video.currentTime = 8;     
      video.play();              
    }
  }
}

import { Component, signal, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PhotoService } from './core/services/photo';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  protected readonly title = signal('snap-diary');
  private photoService = inject(PhotoService);

  ngOnInit(): void {
    this.photoService.deleteExpiredPhotos()
      .catch(error => console.error('Error deleting expired photos:', error));
  }
}

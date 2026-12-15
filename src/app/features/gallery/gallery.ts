import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PhotoService } from '../../core/services/photo';

@Component({
  imports: [RouterLink],
  selector: 'app-gallery',
  styleUrl: './gallery.scss',
  templateUrl: './gallery.html',
})
export class Gallery {
  private photoService = inject(PhotoService);

  constructor() {
    this.photoService.openDatabase()
      .then(db => console.log('Database opened', db))
      .catch (error => console.error('Database error:', error));
  }
}

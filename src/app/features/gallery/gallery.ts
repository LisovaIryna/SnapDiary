import { Component, inject, OnInit, signal, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PhotoService } from '../../core/services/photo';
import { Photo } from '../../core/models/photo.model';

@Component({
  imports: [RouterLink],
  selector: 'app-gallery',
  styleUrl: './gallery.scss',
  templateUrl: './gallery.html',
})
export class Gallery implements OnInit, OnDestroy {
  private photoService = inject(PhotoService);
  photos = signal<Photo[]>([]);
  imageUrls: string[] = [];

  ngOnInit(): void {
    this.photoService.getPhotos()
      .then(photos => {
        this.photos.set(photos);
        this.imageUrls = photos.map(photo => URL.createObjectURL(photo.image));
      })
      .catch(error => console.error('Error loading photos:', error));
  }

  ngOnDestroy(): void {
    this.imageUrls.forEach(url => URL.revokeObjectURL(url));
  }
}

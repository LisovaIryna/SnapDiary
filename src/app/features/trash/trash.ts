import { Component, inject, OnInit, signal, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Photo } from '../../core/models/photo.model';
import { PhotoService } from '../../core/services/photo';

@Component({
  imports: [RouterLink],
  selector: 'app-trash',
  styleUrl: './trash.scss',
  templateUrl: './trash.html',
})
export class Trash implements OnInit, OnDestroy {
  trashPhotos = signal<Photo[]>([]);
  private photoService = inject(PhotoService);
  imageUrls: string[] = [];

  ngOnInit(): void {
    this.photoService.getTrashPhotos()
      .then(photos => {
        this.trashPhotos.set(photos);
        this.imageUrls = photos.map(photo => URL.createObjectURL(photo.image));
      })
      .catch(error => console.error('Error loading trash:', error));
  }

  async restorePhoto(id: string): Promise<void> {
    this.photoService.restorePhoto(id)
      .then(async () => {
        const photos = await this.photoService.getTrashPhotos();
        this.trashPhotos.set(photos);
      })
      .catch(error => console.error('Error restoring photo:', error));
  }

  ngOnDestroy(): void {
    this.imageUrls.forEach(url => URL.revokeObjectURL(url));
  }
}

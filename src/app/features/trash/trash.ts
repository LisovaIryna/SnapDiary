import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Photo } from '../../core/models/photo.model';
import { PhotoService } from '../../core/services/photo';

@Component({
  imports: [RouterLink],
  selector: 'app-trash',
  styleUrl: './trash.scss',
  templateUrl: './trash.html',
})
export class Trash implements OnInit {
  trashPhotos = signal<Photo[]>([]);
  private photoService = inject(PhotoService);

  ngOnInit(): void {
    this.photoService.getTrashPhotos()
      .then(photos => { this.trashPhotos.set(photos); })
      .catch(error => console.error('Error loading trash:', error));
  }
}

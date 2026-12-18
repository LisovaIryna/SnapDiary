import { Injectable } from '@angular/core';
import { Photo } from '../models/photo.model';

@Injectable({
    providedIn: 'root'
})
export class PhotoService {
    openDatabase(): Promise<IDBDatabase> {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open('SnapDiaryDB', 1);

            request.onupgradeneeded = () => {
                const db = request.result;
                if (!db.objectStoreNames.contains('photos')) {
                    db.createObjectStore('photos', { keyPath: 'id' });
                }
            };

            request.onsuccess = () => {
                resolve(request.result);
            };

            request.onerror = () => {
                reject(request.error);
            };
        });
    }

    async addPhoto(photo: Photo): Promise<void> {
        const db = await this.openDatabase();
        const transaction = db.transaction('photos', 'readwrite');
        const store = transaction.objectStore('photos');

        store.add(photo);

        return new Promise((resolve, reject) => {
            transaction.oncomplete = () => {
                resolve();
            };

            transaction.onerror = () => {
                reject(transaction.error);
            };

            transaction.onabort = () => {
                reject(transaction.error);
            };
        });
    }

    async getPhotos(): Promise<Photo[]> {
        const db = await this.openDatabase();
        const transaction = db.transaction('photos', 'readonly');
        const store = transaction.objectStore('photos');
        const request = store.getAll();

        return new Promise((resolve, reject) => {
            request.onsuccess = () => {
                const photos = request.result;
                const galleryPhotos = photos.filter(photo => photo.deletedAt === undefined);

                resolve(galleryPhotos);
            };

            request.onerror = () => {
                reject(request.error);
            };
        });
    }

    async getTrashPhotos(): Promise<Photo[]> {
        const db = await this.openDatabase();
        const transaction = db.transaction('photos', 'readonly');
        const store = transaction.objectStore('photos');
        const request = store.getAll();

        return new Promise((resolve, reject) => {
            request.onsuccess = () => {
                const photos = request.result;
                const trashPhotos = photos.filter(photo => photo.deletedAt !== undefined);

                resolve(trashPhotos);
            };

            request.onerror = () => {
                reject(request.error);
            };
        });
    }

    async moveToTrash(id: string): Promise<void> {
        const db = await this.openDatabase();
        const transaction = db.transaction('photos', 'readwrite');
        const store = transaction.objectStore('photos');
        const request = store.get(id);
        let error: Error | null = null;

        request.onsuccess = () => {
            const photo = request.result;

            if (!photo) {
                error = new Error('Фото не знайдено');
                transaction.abort();
                return;
            }

            photo.deletedAt = Date.now();
            store.put(photo);
        };

        return new Promise((resolve, reject) => {
            transaction.oncomplete = () => {
                resolve();
            };

            transaction.onerror = () => {
                reject(transaction.error);
            };

            transaction.onabort = () => {
                reject(error ?? transaction.error);
            };
        });
    }

    async restorePhoto(id: string): Promise<void> {
        const db = await this.openDatabase();
        const transaction = db.transaction('photos', 'readwrite');
        const store = transaction.objectStore('photos');
        const request = store.get(id);
        let error: Error | null = null;

        request.onsuccess = () => {
            const photo = request.result;

            if (!photo) {
                error = new Error('Фото не знайдено');
                transaction.abort();
                return;
            }

            delete photo.deletedAt;
            store.put(photo);
        };

        return new Promise((resolve, reject) => {
            transaction.oncomplete = () => {
                resolve();
            };

            transaction.onerror = () => {
                reject(transaction.error);
            };

            transaction.onabort = () => {
                reject(error ?? transaction.error);
            };
        });
    }

    async deletePhoto(id: string): Promise<void> {
        const db = await this.openDatabase();
        const transaction = db.transaction('photos', 'readwrite');
        const store = transaction.objectStore('photos');

        store.delete(id);

        return new Promise((resolve, reject) => {
            transaction.oncomplete = () => {
                resolve();
            };

            transaction.onerror = () => {
                reject(transaction.error);
            };

            transaction.onabort = () => {
                reject(transaction.error);
            };
        });
    }

    async deleteExpiredPhotos(): Promise<void> {
        const db = await this.openDatabase();
        const transaction = db.transaction('photos', 'readwrite');
        const store = transaction.objectStore('photos');
        const request = store.getAll();

        request.onsuccess = () => {
            const photos = request.result;
            const expirationDate = Date.now() - 30 * 24 * 60 * 60 * 1000;
            const expiredPhotos = photos.filter(photo =>
                photo.deletedAt !== undefined && photo.deletedAt < expirationDate
            );

            expiredPhotos.forEach(photo => {
                store.delete(photo.id);
            });
        };

        return new Promise((resolve, reject) => {
            transaction.oncomplete = () => {
                resolve();
            };

            transaction.onerror = () => {
                reject(transaction.error);
            };

            transaction.onabort = () => {
                reject(transaction.error);
            };
        });
    }
}

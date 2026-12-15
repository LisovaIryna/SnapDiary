export interface Photo {
    id: string;
    image: Blob;
    date: string;
    description?: string;
    tags?: string[];
    location?: string;
    createdAt: number;
    updatedAt: number;
    deletedAt?: number;
}
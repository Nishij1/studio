export type FileType = 'text' | 'image' | 'audio' | 'video' | 'other';

export type ManagedFile = {
  id: string;
  name: string;
  type: FileType;
  originalSize: number; // in bytes
  compressedSize: number; // in bytes
  createdAt: Date;
  downloadCount: number;
  userId: string;
};

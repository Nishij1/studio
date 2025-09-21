import type { ManagedFile, FileType } from './types';
import { getCurrentUser } from './auth';

// In-memory store for files. In a real app, this would be a database.
let files: ManagedFile[] = [
  {
    id: '1',
    name: 'Q1_Financial_Report.docx',
    type: 'text',
    originalSize: 5242880, // 5MB
    compressedSize: 1048576, // 1MB
    createdAt: new Date('2023-10-26T10:00:00Z'),
    downloadCount: 15,
    userId: 'dummy-user-id',
  },
  {
    id: '2',
    name: 'project-logo-final.png',
    type: 'image',
    originalSize: 2097152, // 2MB
    compressedSize: 943718, // ~0.9MB
    createdAt: new Date('2023-11-15T14:30:00Z'),
    downloadCount: 8,
    userId: 'dummy-user-id',
  },
  {
    id: '3',
    name: 'podcast-episode-4.mp3',
    type: 'audio',
    originalSize: 52428800, // 50MB
    compressedSize: 15728640, // 15MB
    createdAt: new Date('2023-12-01T09:00:00Z'),
    downloadCount: 42,
    userId: 'dummy-user-id',
  },
];

// In a real application, these functions would interact with a persistent database.
// For this example, they manipulate the in-memory `files` array.

export async function getFiles(): Promise<ManagedFile[]> {
  const user = await getCurrentUser();
  if (!user) {
    return [];
  }
  const userFiles = files.filter(file => file.userId === user.uid);
  // Sort by creation date, newest first
  return [...userFiles].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}

export async function getFileById(id: string): Promise<ManagedFile | undefined> {
    const user = await getCurrentUser();
    if (!user) {
        return undefined;
    }
    const file = files.find(file => file.id === id && file.userId === user.uid);
    return file;
}

// Simulates compressing and adding a file
export async function addFile(file: { name: string; size: number }): Promise<ManagedFile> {
  const user = await getCurrentUser();
  if (!user) {
      throw new Error("User not authenticated");
  }

  const fileType = getFileType(file.name);
  const compressedSize = compress(file.size);
  
  const newFile: ManagedFile = {
    id: String(Date.now()),
    name: file.name,
    type: fileType,
    originalSize: file.size,
    compressedSize: compressedSize,
    createdAt: new Date(),
    downloadCount: 0,
    userId: user.uid,
  };
  
  files.unshift(newFile); // Add to the beginning of the array
  return newFile;
}

// Simulates incrementing a download count
export async function incrementDownloadCount(id: string): Promise<ManagedFile | undefined> {
    const user = await getCurrentUser();
    if (!user) {
        return undefined;
    }
  const fileIndex = files.findIndex(file => file.id === id && file.userId === user.uid);
  if (fileIndex !== -1) {
    files[fileIndex].downloadCount += 1;
    return files[fileIndex];
  }
  return undefined;
}

// --- Helper & Simulation Functions ---

function getFileType(fileName: string): FileType {
  const extension = fileName.split('.').pop()?.toLowerCase() || '';
  if (['txt', 'doc', 'docx', 'pdf', 'md'].includes(extension)) return 'text';
  if (['jpg', 'jpeg', 'png', 'gif', 'svg', 'webp'].includes(extension)) return 'image';
  if (['mp3', 'wav', 'ogg', 'flac'].includes(extension)) return 'audio';
  if (['mp4', 'mov', 'avi', 'webm', 'mkv'].includes(extension)) return 'video';
  return 'other';
}

// Placeholder for Huffman coding compression logic
function compress(originalSize: number): number {
  // Simulate compression by reducing size to 20-70% of original
  const compressionRatio = Math.random() * 0.5 + 0.2;
  return Math.floor(originalSize * compressionRatio);
}

// Placeholder for decompression logic
export function decompress(compressedSize: number, originalSize: number): number {
  // In a real scenario, this would return the decompressed data stream
  return originalSize;
}

export function formatBytes(bytes: number, decimals = 2): string {
    if (!+bytes) return '0 Bytes';

    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];

    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
}

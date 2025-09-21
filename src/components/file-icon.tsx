import { FileText, Image, AudioWaveform, Video, File as FileIconDefault } from 'lucide-react';
import type { FileType } from '@/lib/types';

interface FileIconProps {
  type: FileType;
  className?: string;
}

export function FileIcon({ type, className = 'h-5 w-5' }: FileIconProps) {
  switch (type) {
    case 'text':
      return <FileText className={className} />;
    case 'image':
      return <Image className={className} />;
    case 'audio':
      return <AudioWaveform className={className} />;
    case 'video':
      return <Video className={className} />;
    default:
      return <FileIconDefault className={className} />;
  }
}

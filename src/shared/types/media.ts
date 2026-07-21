import { IBasePhoto } from '@/shared/types/project';

export type TMediaType = 'video' | 'photo';

export interface IPhoto {
  id: number;
  created_at: string;
  content_type: string;
  url_original: string;
  url_web: string;
  url_mobile: string;
}

export interface IVideo {
  id: number;
  original_url: string;
  preview_url: string;
}

export type TMediaItem = IVideo | IPhoto | IBasePhoto;

export type TPermissionState =
  | 'checking'
  | 'granted'
  | 'denied'
  | 'prompt'
  | 'no-camera';

import { TMediaType } from '@/shared/types/media';
import { TRespondCastingStatus } from '@/shared/types/respondStatus';
import { ISelectValue } from '@/shared/types/select';

interface IResponseVideo {
  original_url: string;
  preview_url: string;
}

export interface IResponseUser {
  id: number;
  first_name: string;
  last_name: string;
  middle_name?: string;
  gender: string | null;
  age: number | null;
  photo: string | null;
  bookmarked: boolean;
  visible: boolean;
  cities: ISelectValue[];
  job_project_types: ISelectValue[];
  system_photo_attached: boolean;
}

export interface IResponseInfo {
  id: number;
  casting: {
    id: number;
    name: string;
    project_id: number;
  };
  status: TRespondCastingStatus;
  created_at: string;
  cover_letter: null | string;
  user: IResponseUser;
  images: string[] | null;
  videos: IResponseVideo[] | null;
  excerpt_required: boolean;
  excerpt_video: IResponseVideo | null;
  type: 'response' | 'invitation';
}

export interface IResponseInfoResponse {
  response?: IResponseInfo;
  invitation?: IResponseInfo;
}

export interface IMediaFromResponse {
  type: TMediaType;
  id: number;
  original_url: string;
  preview_url?: string;
}

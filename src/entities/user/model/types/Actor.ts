import { ISelectValue } from '@/shared/types/select';

import { IUser } from './UserBase';

export interface IActorEducation {
  id?: string;
  education_type: ISelectValue;
  graduation_year: string;
  name: string;
  specialty: string;
  _new?: boolean;
  _edit?: boolean;
  _destroy?: boolean;
}

export interface IActor extends IUser {
  activity: {
    id: 'actor';
    name: string;
  };
  jobs_attributes: IActorJobExperience[];
  educational_establishments_attributes: IActorEducation[];
  system_photo: string | null;
  system_photo_set_at: string | null;
}

export interface IActorJobExperience {
  end_date: string;
  id?: string;
  name: string;
  project_type: string;
  role: string;
  start_date: string;
  url: string;
  _new?: boolean;
  _edit?: boolean;
  _destroy?: boolean;
}

export type TActorErrors = {
  [K in keyof IActor]?: string[];
};

export interface IActorResponse {
  user: IActor;
}

export type TActorCheckedKeys = Pick<
  IActor,
  | 'driver_license'
  | 'languages'
  | 'cities'
  | 'features'
  | 'skills'
  | 'work_permissions'
  | 'filming_restrictions'
  | 'speech_features'
>;

import { ISelectValue } from '@/shared/types/select';

type TFilmmakerType = 'director' | 'producer' | 'scriptwriter';

export interface IProjectCasting {
  application_deadline_date: string;
  id: number;
  name: string;
  experience: string;
  additional_info: string;
  salary: string;
  salary_period: ISelectValue;
  status: ISelectValue;
  gender: ISelectValue;
  casting_role_id: number;
  project_id: number;
  archive: boolean;
  character_description: string;
  published_at: string;
  completed_at: string;
  archived_at: string;
  updated_at: string;
  available_for_people_with_disabilities: boolean;
  available_for_underage_people: boolean;
  new_responders_count: number;
  user_icons: string[];
  response_status: string;
  bookmarked: boolean;
  role_name: string;
  filming_locations: ISelectValue[];
  casting_locations: ISelectValue[];
  photos: string;
  excerpts: string[];
  total_salary: string;
  project_name: string;
  project_category_name: string;
}

export interface IFilmMaker {
  id: number;
  full_name: string;
  type: TFilmmakerType;
}

export interface IParticipant {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  photo_url: string;
  occupation_id: number;
  occupation_name: string;
  response_id: number;
  casting_name: string;
  casting_role: string;
  gender: string | null;
  system_photo_attached: boolean;
}

export interface IBasePhoto {
  id: number;
  url: string;
}

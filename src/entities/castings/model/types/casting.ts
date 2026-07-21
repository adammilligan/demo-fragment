import { ICity } from '@/shared/types/city';
import { ICompany, TCompanyCategoryIds } from '@/shared/types/company';
import { IPagination } from '@/shared/types/pagination';
import { IBasePhoto, IFilmMaker } from '@/shared/types/project';
import {
  TCastingStatusCounts,
  TRespondCastingStatus
} from '@/shared/types/respondStatus';
import { ISelectValue } from '@/shared/types/select';
import { TEventStatus } from '@/shared/types/statuses';

export interface ICasting {
  id: number;
  project_id: number;
  name: string;
  character_description: string;
  additional_info: string;
  excerpt_required: boolean;
  excerpt: TNullableICastingExcerpt;
  application_deadline_date: string;
  response_status: TNullableRespondCastingStatus;
  invitation_status: TNullableRespondCastingStatus;
  invitation_id: number | null;
  has_invitation: boolean;
  has_response: boolean;
  bookmarked: boolean;
  new_responders_count?: number;
  total_responses_count?: number;
  project_name: string;
  project_category_name: string;
  filming_locations: ISelectValue[];
  role_name: string;
  salary: string;
  salary_period: ISelectValue;
  salary_duration: string;
  total_salary: string;
  status: ICastingStatusValue;
  deleted: boolean;
  project_status: ICastingStatusValue;
  url: string;
  user_icons: string[];
}

export interface ICastingStatusValue extends ISelectValue {
  id: TEventStatus;
}

export interface ICastingResponse {
  cover_letter: string;
  created_at: string;
  id: number;
  images: string[];
  status: TNullableRespondCastingStatus;
  type: 'response' | 'invitation';
  user: ICastingRespondedUser;
}

export interface ICastingRespondedUser {
  age: number;
  bookmarked: boolean;
  first_name: string;
  last_name: string;
  gender: string;
  id: number;
  photo: string;
  visible: boolean;
  system_photo_attached: boolean;
}

export type ICastingResponsesResponse = {
  responses: ICastingResponse[];
  responses_statuses_count: TCastingStatusCounts;
} & IPagination;

export type TNullableRespondCastingStatus = TRespondCastingStatus | null;

export interface ICastingRolesResponse {
  casting_roles: ISelectValue[];
}

export interface ICastingsForInvitationResponse {
  castings: ISelectValue[];
}

export type ICastingsResponse = {
  castings: ICasting[];
  castings_statuses_count: {
    draft: number;
    active: number;
    complete: number;
  };
} & IPagination;

export interface ICastingResponded extends ICasting {
  filming_start_date: string;
  filming_end_date: string;
  response_date: string;
  invitation_date: string;
  outdated: boolean;
  gender: ISelectValue;
  response_status: TRespondCastingStatus;
  invitation_status: TNullableRespondCastingStatus;
  has_invitation: boolean;
  has_response: boolean;
  invitation_id: number;
  response_id: number;
}

export interface ICastingsRespondedUserResponse extends IPagination {
  castings: ICastingResponded[];
}

export interface ICastingExcerpt {
  id: number;
  title: string;
  text: string;
  requirements: string;
  videos: string[];
}

export type TNullableICastingExcerpt = ICastingExcerpt | null;

export interface ICastingInfo {
  available_for_people_with_disabilities: boolean;
  available_for_underage_people: boolean;
  excerpt: ICastingExcerpt;
  filming_restrictions: ICastingInfoFilmingRestrictions;
  bookmarked: boolean;
  casting_role: ISelectValue;
  created_at: Date;
  character_description: string;
  additional_info: string;
  gender: ISelectValue;
  excerpts: ICastingExcerpt[];
  experience: boolean | null;
  filming_locations: ICity[];
  casting_locations: ICity[];
  application_deadline_date: string;
  filming_end_date: string | null;
  new_responders_count: number;
  total_responses_count: number;
  filming_start_date: string | null;
  id: number;
  excerpt_required: boolean;
  name: string;
  response_id: number | null;
  photos: IBasePhoto[] | null;
  response_status: TNullableRespondCastingStatus;
  invitation_status: TNullableRespondCastingStatus;
  invitation_id: number | null;
  has_invitation: boolean;
  has_response: boolean;
  salary: string;
  salary_period: ISelectValue;
  salary_duration: string;
  total_salary: string;
  views_all: number;
  views_today: number;
  appearance_requirement: string;
  url: string;
  status: ICastingStatusValue;
  project: {
    cover_url: string;
    project_link: string;
    description: string;
    filming_start_date: string;
    filming_end_date: string;
    directors: IFilmMaker[];
    id: number;
    name: string;
    producers: IFilmMaker[];
    project_category_name: string;
    scriptwriters: IFilmMaker[];
  };
  company: ICastingCompany;
  project_name: string;
  project_status: ICastingStatusValue;
  user_icons: string[];
}

export interface ICastingCompany extends ICompany {
  legal_name: string;
}

export interface ICastingCompanyCategory {
  id: TCompanyCategoryIds;
  name: string;
}

export interface ICastingInfoResponse {
  casting: ICastingInfo;
}

export interface ICastingInfoFilmingRestrictions {
  animal_work: boolean;
  bed_scenes: boolean;
  extreme_weather: boolean;
  smoking_and_alcohol: boolean;
  violence_and_cruelty: boolean;
}

export type IFavoriteCastingsResponse = {
  castings: IFavoriteCasting[];
} & IPagination;

export interface IFavoriteCasting extends ICasting {
  filming_start_date: string | null;
  filming_end_date: string | null;
  gender: IGender | null;
  casting_locations: ISelectValue[] | null;
}

export interface IGender {
  id: 'male' | 'female' | 'not_specified';
  name: string;
}

export type TConditionalExcerptAttributes =
  | {
      _destroy: boolean;
      id: number;
      title?: never;
      text?: never;
      requirements?: never;
    }
  | {
      _destroy?: never;
      id?: never;
      title?: string;
      text?: string;
      requirements?: string;
    };

export interface ICastingManagementForm {
  name: string; // Название кастинга
  casting_role_id: number; // Тип роли (ID)
  excerpt_required: boolean; // Обязательна ли видеочитка
  excerpt_attributes: TConditionalExcerptAttributes | null;
  gender: string; // Пол
  application_deadline_date: string; // Дата срока приема заявок
  appearance_requirement: string; // Требования к внешности
  filming_start_date: string | null; // Дата начала съёмок
  filming_end_date: string | null; // Дата окончания съёмок
  character_description: string; // Описание персонажа
  additional_info: string; // Дополнительная информация
  salary: string; // Размер оплаты
  salary_period: string; // Период оплаты
  salary_duration: string; // Количество выплат
  casting_location_ids: ICity[]; // id мест проведения кастинга
  filming_location_ids: ICity[]; // id мест локации съемок
  status?: 'draft' | 'active'; // Статус кастинга
  experience: boolean | null; // Опыт работы
  available_for_people_with_disabilities: boolean; // Доступно для людей с инвалидностью
  available_for_underage_people: boolean; // Доступно несовершеннолетним
  filming_restrictions: ICastingInfoFilmingRestrictions;
  photos: (File | IBasePhoto)[] | null;
}

export interface ICastingManagementFormData
  extends Omit<
    ICastingManagementForm,
    'casting_location_ids' | 'filming_location_ids'
  > {
  casting_location_ids: number[];
  filming_location_ids: number[];
  status: 'draft' | 'active';
}

export interface ICastingSaveResponse {
  status: TEventStatus;
}

export interface ICastingNewsItem {
  id: number;
  content: string;
  active: boolean;
  deactivated_at: string | null;
  created_at: string;
  updated_at: string;
  newsable_id: number;
  newsable_type: string;
}

export interface ICastingNewsActionResponse {
  news: ICastingNewsItem;
}

export interface ICastingNewsResponse extends IPagination {
  news: ICastingNewsItem[];
}

export interface IShortCasting {
  id: number;
  name: string;
  project_id: number;
}

export interface ICastingsListResponse {
  castings: IShortCasting[];
}

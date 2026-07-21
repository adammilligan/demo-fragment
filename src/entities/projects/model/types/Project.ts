import { IPagination } from '@/shared/types/pagination';
import {
  IFilmMaker,
  IParticipant,
  IProjectCasting
} from '@/shared/types/project';
import { ISelectValue } from '@/shared/types/select';
import { TEventStatus } from '@/shared/types/statuses';

export interface IProjectCategoriesResponse {
  project_categories: ISelectValue[];
}

export interface IProject {
  id: number;
  project_category_name: string;
  name: string;
  status: TEventStatus;
  filming_start_date: string;
  filming_end_date: string;
  published_at: string;
  active_castings_count: number;
  participants_count: number;
  project_link: string;
  cover_url: string;
  directors: IFilmMaker[];
  producers: IFilmMaker[];
  scriptwriters: IFilmMaker[];
  url: string;
}

export type IProjectsResponse = {
  projects: IProject[];
} & IPagination;

export interface IProjectInfo {
  id: number;
  name: string;
  description: string;
  filming_period: string;
  author_id: number;
  published_at: string;
  invites_enabled: boolean;
  status: TEventStatus;
  project_category_id: number;
  cover_url: string;
  project_category_name: string;
  castings: IProjectCasting[];
  filming_start_date: string | null;
  filming_end_date: string | null;
  participants: IParticipant[];
  participants_count: number;
  responses_count: number;
  invite_link: string;
  project_link: string | null;
  directors: IFilmMaker[];
  producers: IFilmMaker[];
  scriptwriters: IFilmMaker[];
  url: string;
}

export interface IProjectSaveResponse {
  project: IProjectInfo;
}

export type IProjectInfoResponse = {
  project: IProjectInfo;
};

export type TProjectStatus = 'active' | 'draft' | 'complete';

export interface IFilmMakersResponse {
  filmmakers: IFilmMaker[];
}

export interface ITopProject {
  id: number;
  cover_cropped_url: string;
  project_category_name: string;
}

export interface IProjectManagementForm {
  id?: string;
  name: string; // Название проекта
  description: string; // Описание проекта
  filming_start_date: string; // Дата начала съёмок
  filming_end_date: string; // Дата окончания съёмок
  project_category_id: number; // Тип проекта (ID)
  scriptwriter_ids: number[]; // Сценаристы
  director_ids: number[]; // Режиссёры
  producer_ids: number[]; // Продюсеры
  project_link: string; // Ссылка на проект
  cover?: File; // Обложка проекта
  status?: 'draft' | 'active'; // Статус проекта
  delete_cover?: boolean; // Нужно ли удалить старую обложку
}

export interface IProjectsForInvitationResponse {
  projects: ISelectValue[];
}

export interface IShortProject {
  id: number;
  name: string;
  project_id: number;
}

export interface IProjectsListResponse {
  projects: IShortProject[];
}

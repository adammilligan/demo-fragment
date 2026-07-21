import { IAuth } from '@/shared/types/auth';
import { IPagination } from '@/shared/types/pagination';

import { IActor } from './Actor';
import { IDirector } from './Director';

export type TUser = IActor | IDirector;

export interface IActorUser {
  id: number;
  first_name: string;
  last_name: string;
  age: number | null;
  photo: string | null;
  gender: string | null;
  bookmarked: boolean;
  visible: boolean;
  system_photo_attached: boolean;
}

export interface ITopUsersResponse {
  users: IActorUser[];
}

interface ISubscriptionSettingActiveStatus {
  active: boolean;
}

export interface ISubscriptionSettingTypes {
  push: ISubscriptionSettingActiveStatus;
  regular: ISubscriptionSettingActiveStatus;
  email: ISubscriptionSettingActiveStatus;
}

export interface ISubscriptionSetting {
  slug: string;
  label: string;
  types: ISubscriptionSettingTypes;
}

export interface INotificationSettingsResponse {
  user: {
    id: number;
    subscriptions: ISubscriptionSetting[];
  };
}

export type IUsersResponse = {
  users: IActorUser[];
} & IPagination;

export interface IActorFiltersForm {
  name: string;
  gender: string | null;
  country_ids: number[];
  language_ids: number[];
  hair_color: string[];
  hair_length: string[];
  eye_color: string[];
  appearance_type: string[];
  body_type: string[];
  height: number[];
  weight: number[];
  skills: string[];
  top_size: string[];
  bottom_size: string[];
  shoe_size: string[];
  features: string[];
  speech_features: string[];
  experience: boolean | null;
  filming_restrictions: string[];
  work_permissions: string[];
}

export interface ISuccessLoginResponse {
  user: TUser;
  auth: IAuth;
}

export interface ISuccessPasswordRecoveryResponse {
  user: {
    id: number;
  };
}

import { ISelectValue } from '@/shared/types/select';

export type TClassifierKey =
  | 'activity'
  | 'gender'
  | 'hair_color'
  | 'hair_length'
  | 'body_type'
  | 'experience'
  | 'marital_status'
  | 'salary_period'
  | 'driver_license'
  | 'features'
  | 'speech_features'
  | 'performed_in'
  | 'communication_method'
  | 'appearance_type'
  | 'work_permissions'
  | 'skills'
  | 'filming_restrictions'
  | 'profile_visibility'
  | 'countries'
  | 'languages'
  | 'education_types'
  | 'project_types'
  | 'eye_color'
  | 'cities'
  | 'top_size'
  | 'bottom_size'
  | 'shoe_size'
  | 'company_categories';

export type TCastingsClassifierKey =
  | 'gender'
  | 'salary_period'
  | 'filming_restrictions'
  | 'casting_roles'
  | 'casting_locations'
  | 'companies'
  | 'directors'
  | 'availabilities'
  | 'producers'
  | 'project_categories'
  | 'scriptwriters';

export type TClassifiers = Record<TClassifierKey, ISelectValue[]>;
export type TCastingsClassifiers = Record<
  TCastingsClassifierKey,
  ISelectValue[]
>;

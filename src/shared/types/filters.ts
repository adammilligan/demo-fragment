/**
 * Интерфейс для фильтров проектов и кастингов
 */
export interface IProjectAndCastingsFiltersForm {
  // Параметры для кастингов
  name: string;
  gender: string | null;
  casting_location_ids: number[];
  salary: number;
  total_salary: number;
  salary_period: string | null;
  casting_role_id: number | null;
  experience: boolean | null;
  work_permissions: string[];
  filming_have_scenes: string[];
  filming_have_not_scenes: string[];
  availabilities: string[];
  response_status: string;
  // Параметры для проектов
  filming_location_ids: number[];
  // Общие параметры
  project_category_id: string | null;
  company_ids: number[];
  director_ids: number[];
  producer_ids: number[];
  scriptwriter_ids: number[];
}

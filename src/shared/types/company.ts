export interface ICompany {
  name: string;
  category: ICompanyCategory;
  contact_email: string | null;
  contact_phone: string | null;
  logo: string | null;
  id: number;
  legal_name: string;
}

export interface ICompanyCategory {
  id: TCompanyCategoryIds;
  name: string;
}

export type TCompanyCategoryIds = 'casting_agency' | 'cinema_company' | 'other';

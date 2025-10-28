export interface Organization {
  id: string;
  name: string;
  directorName: string;
  phoneNumber: string;
  address: {
    city: string;
    street: string;
    house: string;
  };
}

export interface OrganizationFormData {
  name: string;
  directorName: string;
  phoneNumber: string;
  city: string;
  street: string;
  house: string;
}

export type SortField = 'name' | 'directorName';
export type SortOrder = 'asc' | 'desc';

export interface SortConfig {
  field: SortField;
  order: SortOrder;
}

export interface PaginationConfig {
  currentPage: number;
  itemsPerPage: number;
  totalItems: number;
}

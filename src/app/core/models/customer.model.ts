/**
 * Shape of a single customer record, matching the actual API response
 * from ReadAllCRMClients (verified against a real response, not assumed).
 */
export interface Customer {
  Id: number;
  NameAR: string;
  NameEN: string;
  Name: string;
  CommercialName: string;
  Code: string;
  MobileWithPrefix: string;
  PhoneWithPrefix: string;
  Mobile: string;
  Phone: string;
  Fax: string;
  Email: string;
  Website: string;
  Country: string;
  CountryName: string;
  City: string;
  RequestSource: string;
  Address: string;
  Employment: string;
  Type: number;
  PaymentProfile: number;
  CountryId: number;
  CityId: number;
  CityName: string;
  RegionId: number;
  RegionName: string;
  ClientType: string;
  ClassificationId?: number;
  ClassificationName: string;
  AccountManagerId?: number;
  CreatedDate?: string;
  CreatedEmpId?: number;
  UpdatedDate?: string;
  UpdatedEmpId?: number;
  DeletedDate?: string;
  DeletedEmpId?: number;
  AccountManagerName: string;
  ProPresentClientName: string;
  PaymentProfileName: string;
  PaymentProfileId: number;
  BusinessFieldName: string;
  BusinessFieldId: number;
  Latitude: number;
  Longitude: number;
  AccountTypeName: string;
  AccountTypeId: number;
  CountLeadRequests: number;
}

/**
 * Full response shape returned by the Read API.
 * Data  = the customer records (the API returns the full dataset in one call)
 * Total = total record count, used to build client-side pagination
 */
export interface CustomerListResponse {
  Data: Customer[];
  Total: number;
}

/** A single table column definition, used to drive dynamic column visibility */
export interface ColumnDef {
  field: string;
  header: string;
}

/** Filters the user can apply on top of the customer list */
export interface CustomerFilters {
  clientType: string | null;
  country: string | null;
}

/**
 * Query params accepted by the Read API. PageNumber/PageSize/Sort are kept
 * here for completeness, but the current API ignores them and always
 * returns the full dataset (see README for details).
 */
export interface CustomerQueryParams {
  Text: string;
  Direction: 'ltr' | 'rtl';
  InCT: string;
  PageNumber?: number;
  PageSize?: number;
  SortColumn?: string;
  SortDirection?: 'asc' | 'desc';
}

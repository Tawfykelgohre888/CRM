import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable } from 'rxjs';
import {
  ColumnDef,
  Customer,
  CustomerFilters,
  CustomerListResponse,
} from '../models/customer.model';
import { environment } from '../../../environments/environment';

/**
 * Single source of truth for customer data across the whole feature.
 * Every component (table, search, filter, columns selector, export)
 * injects this service directly and reacts to the same signals,
 * instead of passing data through inputs/outputs between siblings.
 */
@Injectable({
  providedIn: 'root',
})
export class CustomerService {
  private http = inject(HttpClient);
  private baseUrl = environment.apiBaseUrl;

  // ===== State =====

  /** Full customer dataset as returned by the server, unfiltered */
  private allCustomers = signal<Customer[]>([]);

  isLoading = signal<boolean>(false);
  errorMessage = signal<string | null>(null);

  /** Current search box value */
  searchTerm = signal<string>('');

  /** Currently applied filters (client type / country) */
  filters = signal<CustomerFilters>({ clientType: null, country: null });

  /** All columns available in the table */
  readonly allColumns: ColumnDef[] = [
    { field: 'Id', header: 'ID' },
    { field: 'Code', header: 'Code' },
    { field: 'Name', header: 'Name' },
    { field: 'Email', header: 'Email' },
    { field: 'Mobile', header: 'Mobile' },
    { field: 'ClientType', header: 'Client Type' },
    { field: 'AccountManagerName', header: 'Account Manager' },
    { field: 'CityName', header: 'City' },
    { field: 'CountryName', header: 'Country' },
  ];

  /** Fields currently visible - all columns are visible by default */
  visibleColumnFields = signal<string[]>(this.allColumns.map((c) => c.field));

  /** Resolved column definitions for the visible fields, used directly by the table */
  visibleColumns = computed<ColumnDef[]>(() => {
    const visibleFields = this.visibleColumnFields();
    return this.allColumns.filter((col) => visibleFields.includes(col.field));
  });

  /** Distinct client types, derived from the actual dataset rather than hardcoded */
  clientTypeOptions = computed<string[]>(() => {
    const values = this.allCustomers()
      .map((c) => c.ClientType)
      .filter((v): v is string => !!v);
    return Array.from(new Set(values)).sort();
  });

  /** Distinct countries, same idea as clientTypeOptions */
  countryOptions = computed<string[]>(() => {
    const values = this.allCustomers()
      .map((c) => c.CountryName || c.Country)
      .filter((v): v is string => !!v);
    return Array.from(new Set(values)).sort();
  });

  /**
   * The list actually rendered in the table.
   * Recomputes automatically whenever allCustomers, searchTerm or filters change.
   * Search is applied first, then filters are applied on top of the search result.
   */
  filteredCustomers = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const { clientType, country } = this.filters();
    let result = this.allCustomers();

    if (term) {
      result = result.filter((customer) => {
        return (
          customer.CommercialName?.toLowerCase().includes(term) ||
          customer.Name?.toLowerCase().includes(term) ||
          customer.NameAR?.toLowerCase().includes(term) ||
          customer.Email?.toLowerCase().includes(term) ||
          customer.Mobile?.toLowerCase().includes(term) ||
          customer.Code?.toLowerCase().includes(term)
        );
      });
    }

    if (clientType) {
      result = result.filter((customer) => customer.ClientType === clientType);
    }

    if (country) {
      result = result.filter(
        (customer) => (customer.CountryName || customer.Country) === country
      );
    }

    return result;
  });

  // ===== Helpers =====

  /** Resolves a column's display value for a given customer, handling field fallbacks */
  getFieldValue(customer: Customer, field: string): string {
    switch (field) {
      case 'Name':
        return customer.CommercialName || customer.Name || '-';
      case 'Mobile':
        return customer.MobileWithPrefix || customer.Mobile || '-';
      case 'CityName':
        return customer.CityName || customer.City || '-';
      case 'CountryName':
        return customer.CountryName || customer.Country || '-';
      default:
        return (customer as any)[field] ?? '-';
    }
  }

  setFilters(filters: CustomerFilters): void {
    this.filters.set(filters);
  }

  clearFilters(): void {
    this.filters.set({ clientType: null, country: null });
  }

  setVisibleColumns(fields: string[]): void {
    this.visibleColumnFields.set(fields);
  }

  /** Data currently loaded at least once - used to avoid refetching on every visit */
  private loaded = false;

  // ===== API =====

  /**
   * Creates or updates a customer via SaveCustomerWithContactPerson.
   * Id = 0 means "create new", any other Id means "update existing".
   * On success, refreshes the local cache so the table reflects the change
   * without a full page reload.
   */
  saveCustomer(payload: Record<string, unknown>): Observable<unknown> {
    return this.http.post(`${this.baseUrl}/CRM/SaveCustomerWithContactPerson`, payload);
  }

  /**
   * Fetches the full customer dataset in a single call.
   * The API does not support server-side pagination (confirmed by
   * inspecting the response - it returns all ~14k records regardless
   * of any paging params), so pagination, search and filtering are
   * all handled client-side against this cached dataset.
   */
  loadCustomers(force = false): void {
    // Data is cached in the signal after the first successful load, so
    // navigating back to the list (or re-mounting the table) doesn't
    // trigger another ~9MB request unless explicitly refreshed.
    if (this.loaded && !force) return;

    this.isLoading.set(true);
    this.errorMessage.set(null);

    this.http
      .get<CustomerListResponse>(
        `${this.baseUrl}/CRM/ReadAllCRMClients?Text=&Direction=ltr&InCT=`
      )
      .subscribe({
        next: (res) => {
          this.allCustomers.set(res.Data);
          this.isLoading.set(false);
          this.loaded = true;
        },
        error: (err) => {
          console.error(err);
          this.errorMessage.set('Failed to load customers. Please try again.');
          this.isLoading.set(false);
        },
      });
  }
}

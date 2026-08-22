# ERP CRM - Customer Management

Customer management screen for the ERP/CRM platform, built as part of the Senior Front-End Developer technical assessment. Covers listing customers with search, filtering and column control, plus exporting to Excel.

## Stack

- Angular 17 (standalone components, no NgModules)
- Signals for state
- RxJS for async/event handling
- PrimeNG for the data table and form controls
- SheetJS (`xlsx`) for Excel export

## Project structure

```
src/app/
  core/
    models/         customer.model.ts - types matching the real API response
    services/        customer.service.ts - single source of truth for customer data
    interceptors/     auth.interceptor.ts - attaches the API token to every request
  features/customers/
    customer-list/    the list screen and everything on it
      search/
      filter/
      columns-selector/
      export-excel/
      btn-add-customer/
      table/
    customer-form/     create/edit screen
  shared/              generic reusable pieces
```

Each piece under `customer-list/` is a small standalone component with one job. None of them talk to each other directly - they all inject `CustomerService` and read/write the same signals. The parent `customer-list.component` just arranges them on the page; it holds no state itself.

## About the API and pagination

The brief mentions server-side pagination for 100k+ records, but the `ReadAllCRMClients` endpoint doesn't support paging - it returns the entire dataset in a single call regardless of query params (verified via Postman: a plain request already returns ~14k records, a ~9.6MB payload). There's no `PageNumber`/`PageSize` support to plug into.

Given that constraint, the approach here is:

1. Fetch the full dataset once, on load.
2. Cache it in `CustomerService` as a signal (`allCustomers`).
3. Do pagination, search, sort and filtering entirely client-side against that cached array, via PrimeNG's built-in table paginator.
4. The table only ever renders the current page's rows, so the DOM stays small regardless of the underlying dataset size.

This keeps the UX identical to what a "real" server-paginated table would look like (page numbers, next/prev, results count, adjustable page size) - the difference is invisible to the user, it's just where the slicing happens.

If the API later adds real paging support, only `CustomerService.loadCustomers()` needs to change - the rest of the app already treats the customer list as an opaque signal and wouldn't need to know.

## State management: Signals + RxJS

Signals hold anything the UI reads directly and re-renders on:

- `allCustomers`, `isLoading`, `errorMessage`
- `searchTerm`, `filters`, `visibleColumnFields`
- `filteredCustomers` - a `computed()` combining the three above; it re-evaluates automatically whenever `allCustomers`, `searchTerm` or `filters` change, so there's no manual "refresh the table" call anywhere

RxJS is used where there's an actual stream of events to manage, not just a value to hold - specifically the search input, where `debounceTime(300)` + `distinctUntilChanged()` avoid recalculating the filtered list on every keystroke. Once the debounced value lands, it's written into the `searchTerm` signal and everything downstream reacts from there.

## Auth

The API token lives in `src/environments/environment.ts` and is attached to every outgoing request by `authInterceptor`, registered in `app.config.ts`. No component or service deals with the token directly.

## Running locally

```bash
npm install
ng serve
```

Then open `http://localhost:4200`.

## What's implemented

- [x] Customer list with client-side pagination (PrimeNG table)
- [x] Search (debounced, RxJS)
- [x] Filtering by client type and country
- [x] Toggleable column visibility
- [x] Export to Excel (full filtered dataset, not just the current page)
- [x] Auth interceptor
- [ ] Create/Edit customer form (Reactive Forms + validation) - in progress
"# CRM" 

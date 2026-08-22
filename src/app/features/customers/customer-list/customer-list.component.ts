import { Component, signal } from '@angular/core';
import { SearchComponent } from './search/search.component';
import { TableComponent } from './table/table.component';
import { ExportExcelComponent } from './export-excel/export-excel.component';
import { FilterComponent } from './filter/filter.component';
import { ColumnsSelectorComponent } from './columns-selector/columns-selector.component';
import { CustomerFormComponent } from '../customer-form/customer-form.component';
import { Customer } from '../../../core/models/customer.model';

/**
 * Container component for the customers screen. It owns just the bit
 * of state needed to open/close the add/edit modal - everything about
 * the list itself (data, search, filters, columns) stays in CustomerService.
 */
@Component({
  selector: 'app-customer-list',
  standalone: true,
  imports: [
    SearchComponent,
    TableComponent,
    ExportExcelComponent,
    FilterComponent,
    ColumnsSelectorComponent,
    CustomerFormComponent,
  ],
  templateUrl: './customer-list.component.html',
})
export class CustomerListComponent {
  formVisible = signal(false);
  editingCustomer = signal<Customer | null>(null);

  openAddForm(): void {
    this.editingCustomer.set(null);
    this.formVisible.set(true);
  }

  openEditForm(customer: Customer): void {
    this.editingCustomer.set(customer);
    this.formVisible.set(true);
  }

  closeForm(): void {
    this.formVisible.set(false);
  }

  onSaved(): void {
    this.formVisible.set(false);
  }
}

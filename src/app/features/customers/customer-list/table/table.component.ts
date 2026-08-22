import { Component, EventEmitter, Output, inject, signal } from '@angular/core';
import { TableModule } from 'primeng/table';
import { SkeletonModule } from 'primeng/skeleton';
import { CustomerService } from '../../../../core/services/customer.service';
import { Customer } from '../../../../core/models/customer.model';

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [TableModule, SkeletonModule],
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss',
})
export class TableComponent {
  private customerService = inject(CustomerService);

  @Output() edit = new EventEmitter<Customer>();

  customers = this.customerService.filteredCustomers;
  isLoading = this.customerService.isLoading;
  errorMessage = this.customerService.errorMessage;
  columns = this.customerService.visibleColumns;

  /** which row's actions dropdown is currently open */
  openActionsFor = signal<number | null>(null);

  getValue(customer: Customer, field: string): string {
    return this.customerService.getFieldValue(customer, field);
  }

  toggleActions(customerId: number): void {
    this.openActionsFor.set(this.openActionsFor() === customerId ? null : customerId);
  }

  onEdit(customer: Customer): void {
    this.openActionsFor.set(null);
    this.edit.emit(customer);
  }

  refresh(): void {
    this.customerService.loadCustomers(true);
  }

  ngOnInit(): void {
    this.customerService.loadCustomers();
  }
}

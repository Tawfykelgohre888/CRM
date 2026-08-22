import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DropdownModule } from 'primeng/dropdown';
import { CustomerService } from '../../../../core/services/customer.service';

@Component({
  selector: 'app-filter',
  standalone: true,
  imports: [FormsModule, DropdownModule],
  templateUrl: './filter.component.html',
})
export class FilterComponent {
  customerService = inject(CustomerService);

  open = false;

  // Local selections drive the dropdowns; committed to the service on change
  selectedClientType: string | null = null;
  selectedCountry: string | null = null;

  applyFilters(): void {
    this.customerService.setFilters({
      clientType: this.selectedClientType,
      country: this.selectedCountry,
    });
  }

  clear(): void {
    this.selectedClientType = null;
    this.selectedCountry = null;
    this.customerService.clearFilters();
  }
}

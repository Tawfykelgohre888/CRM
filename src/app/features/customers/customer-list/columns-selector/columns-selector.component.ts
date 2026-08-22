import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MultiSelectModule } from 'primeng/multiselect';
import { CustomerService } from '../../../../core/services/customer.service';
import { ColumnDef } from '../../../../core/models/customer.model';

@Component({
  selector: 'app-columns-selector',
  standalone: true,
  imports: [FormsModule, MultiSelectModule],
  templateUrl: './columns-selector.component.html',
})
export class ColumnsSelectorComponent {
  customerService = inject(CustomerService);

  onSelectionChange(selected: ColumnDef[]): void {
    const fields = selected.map((col) => col.field);
    this.customerService.setVisibleColumns(fields);
  }
}

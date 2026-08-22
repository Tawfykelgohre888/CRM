import { Component, inject } from '@angular/core';
import * as XLSX from 'xlsx';
import { CustomerService } from '../../../../core/services/customer.service';
import { Customer } from '../../../../core/models/customer.model';

@Component({
  selector: 'app-export-excel',
  standalone: true,
  templateUrl: './export-excel.component.html',
})
export class ExportExcelComponent {
  private customerService = inject(CustomerService);

  exportToExcel(): void {
    // Export the full filtered dataset, not just the current pagination page
    const customers = this.customerService.filteredCustomers();

    const rows = customers.map((c: Customer) => ({
      ID: c.Id,
      Code: c.Code,
      Name: c.CommercialName || c.Name,
      Email: c.Email,
      Mobile: c.MobileWithPrefix || c.Mobile,
      'Client Type': c.ClientType,
      'Account Manager': c.AccountManagerName,
      City: c.CityName || c.City,
      Country: c.CountryName || c.Country,
    }));

    const worksheet = XLSX.utils.json_to_sheet(rows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Customers');
    XLSX.writeFile(workbook, `customers-export-${Date.now()}.xlsx`);
  }
}

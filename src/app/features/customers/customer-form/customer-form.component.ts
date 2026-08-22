import { Component, EventEmitter, Input, OnChanges, Output, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CustomerService } from '../../../core/services/customer.service';
import { Customer } from '../../../core/models/customer.model';

@Component({
  selector: 'app-customer-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './customer-form.component.html',
})
export class CustomerFormComponent implements OnChanges {
  private fb = inject(FormBuilder);
  private customerService = inject(CustomerService);

  /** null = creating a new customer, otherwise editing this one */
  @Input() customer: Customer | null = null;
  @Input() visible = false;
  @Output() closed = new EventEmitter<void>();
  @Output() saved = new EventEmitter<void>();

  isSaving = false;

  form = this.fb.group({
    Code: [{ value: '', disabled: true }],
    Company: [''],
    CommercialName: ['', Validators.required],
    LegalArabicName: [''],
    LegalEnglishName: [''],
    LegalFrenchName: [''],
    JobTitle: [''],
    BirthDate: [''],
    Email: ['', Validators.email],
    Fax: [''],
    NationalID: [''],
    Website: [''],
    PassportNumber: [''],
    Address: [''],
    DistrictArabic: [''],
    DistrictEnglish: [''],
    StreetArabic: [''],
    StreetEnglish: [''],
    Region: [''],
    Country: [''],
    City: [''],
    MainAccount: [''],
    Mobile: ['', [Validators.pattern(/^\+?[0-9]{8,15}$/)]],
    Phone: [''],
    BuildingNumber: [''],
    PostalCode: [''],
    VATRegistrationNumber: [''],
    GroupVATRegistrationNumber: [''],
    AccountNumber: [''],
    SwiftNumber: [''],
    PayeeBank: [''],
    CommercialRegistrationNumber: [''],
  });

  ngOnChanges(): void {
    if (!this.visible) return;

    if (this.customer) {
      this.form.patchValue({
        Code: this.customer.Code,
        CommercialName: this.customer.CommercialName,
        LegalArabicName: this.customer.NameAR,
        LegalEnglishName: this.customer.NameEN,
        Email: this.customer.Email,
        Fax: this.customer.Fax,
        Website: this.customer.Website,
        Address: this.customer.Address,
        Country: this.customer.CountryName || this.customer.Country,
        City: this.customer.CityName || this.customer.City,
        Mobile: this.customer.MobileWithPrefix || this.customer.Mobile,
        Phone: this.customer.PhoneWithPrefix || this.customer.Phone,
      });
    } else {
      this.form.reset();
    }
  }

  get f() {
    return this.form.controls;
  }

  close(): void {
    this.closed.emit();
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSaving = true;
    const payload = {
      Id: this.customer?.Id ?? 0,
      ...this.form.getRawValue(),
    };

    this.customerService.saveCustomer(payload).subscribe({
      next: () => {
        this.isSaving = false;
        this.saved.emit();
      },
      error: (err) => {
        console.error(err);
        this.isSaving = false;
      },
    });
  }
}

import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, Subscription } from 'rxjs';
import { CustomerService } from '../../../../core/services/customer.service';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './search.component.html',
})
export class SearchComponent implements OnInit, OnDestroy {
  private customerService = inject(CustomerService);
  private subscription?: Subscription;

  searchControl = new FormControl('', { nonNullable: true });

  ngOnInit(): void {
    this.subscription = this.searchControl.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged()
      )
      .subscribe((value) => {
        this.customerService.searchTerm.set(value);
      });
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }
}

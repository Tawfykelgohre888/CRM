import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './app-shell.component.html',
})
export class AppShellComponent {
  navItems = [
    { label: 'Dashboard', icon: 'pi-th-large', link: '/dashboard' },
    { label: 'Customer', icon: 'pi-user', link: '/customers' },
    { label: 'Potential Request', icon: 'pi-users', link: '/potential-request' },
    { label: 'Quotation', icon: 'pi-file', link: '/quotation' },
    { label: 'Sales Order', icon: 'pi-shopping-cart', link: '/sales-order' },
    { label: 'Tickets', icon: 'pi-ticket', link: '/tickets' },
  ];
}

import { Component } from '@angular/core';
import { NavbarComponent } from './components/navbar/navbar.component';
import { EmployeeListComponent } from './components/employee-list/employee-list.component';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NavbarComponent, EmployeeListComponent],
  template: `
    <app-navbar></app-navbar>
    <app-employee-list></app-employee-list>
  `
})
export class AppComponent {}

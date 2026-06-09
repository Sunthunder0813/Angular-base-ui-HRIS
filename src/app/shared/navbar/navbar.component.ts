import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  menuOpen = false;
  isLoggedIn = false;
  currentPage = 'Dashboard';

  private authRoutes = ['/dashboard', '/employees', '/attendance', '/leave', '/payroll', '/payslips', '/reports', '/settings'];

  constructor(private router: Router) {
    this.router.events
      .pipe(filter(e => e instanceof NavigationEnd))
      .subscribe((e: any) => {
        const segments: Record<string, string> = {
          '/dashboard': 'Dashboard',
          '/employees': 'Employees',
          '/attendance': 'Attendance',
          '/leave': 'Leave',
          '/payroll': 'Payroll',
          '/payslips': 'Payslips',
          '/reports': 'Reports',
          '/settings': 'Settings',
        };
        this.isLoggedIn = this.authRoutes.includes(e.url);
        this.currentPage = segments[e.url] ?? 'Dashboard';
        this.menuOpen = false;
      });
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }

  logout(): void {
    this.isLoggedIn = false;
    this.menuOpen = false;
    this.router.navigate(['/']);
  }
}
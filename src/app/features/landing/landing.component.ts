import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from '../../shared/navbar/navbar.component';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterModule, NavbarComponent],
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.css']
})
export class LandingComponent {
  features = [
    { title: 'Employee records',   desc: 'Centralized profiles, documents, and history for every team member.'     },
    { title: 'Attendance tracking', desc: 'Daily logs, shift schedules, and absence management in one view.'       },
    { title: 'Payroll',            desc: 'Automate payslips, deductions, and government contributions.'            },
    { title: 'Leave management',   desc: 'Apply, approve, and track leave requests with full audit trail.'         },
    { title: 'Analytics',          desc: 'Reports and dashboards to keep HR decisions data-driven.'               },
    { title: 'Role-based access',  desc: 'Admin, HR, and employee roles with appropriate permissions.'            },
  ];
}
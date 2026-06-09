import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from '../../shared/navbar/navbar.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, NavbarComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  activeMenu = 'dashboard';

  setMenu(menu: string): void {
    this.activeMenu = menu;
  }

  stats = [
    { label: 'Total employees', value: 124 },
    { label: 'Present today',   value: 108 },
    { label: 'On leave',        value: 9   },
    { label: 'Open requests',   value: 4   },
  ];

  recentEmployees = [
    { initials: 'JD', name: 'Juan dela Cruz',  role: 'HR Officer'       },
    { initials: 'MS', name: 'Maria Santos',     role: 'Finance Analyst'  },
    { initials: 'RL', name: 'Ramon Lim',        role: 'IT Staff'         },
    { initials: 'AC', name: 'Ana Corpus',       role: 'Operations'       },
  ];

  leaveRequests = [
    { name: 'Juan dela Cruz', status: 'Pending'  },
    { name: 'Maria Santos',   status: 'Approved' },
    { name: 'Ramon Lim',      status: 'Pending'  },
    { name: 'Ana Corpus',     status: 'Approved' },
  ];

  attendance = [
    { label: 'Present', percent: 87 },
    { label: 'On leave', percent: 7  },
    { label: 'Absent',  percent: 6  },
  ];

  quickActions = [
    { label: 'Add new employee'    },
    { label: 'Create leave request' },
    { label: 'Run payroll'          },
    { label: 'Export report'        },
    ];
}
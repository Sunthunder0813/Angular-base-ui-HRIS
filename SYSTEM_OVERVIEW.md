# HRIS System Overview
> Human Resource Information System — AI Handoff Document  
> Last updated: June 09, 2026

---

## 1. Project Summary

This is a **Human Resource Information System (HRIS)** built as a full-stack web application. The frontend is built with **Angular 21 (standalone components)** and the backend will be built with **Django REST Framework**. The project is currently in the **frontend UI phase** — all base pages and components are built and fully mobile-responsive. The backend is not yet connected.

---

## 2. Tech Stack

| Layer       | Technology                          |
|-------------|--------------------------------------|
| Frontend    | Angular 21, TypeScript, CSS          |
| Backend     | Django (Python), Django REST Framework |
| Database    | PostgreSQL (via Supabase, planned)   |
| Auth        | Django auth / JWT (planned)          |
| Icons       | Tabler Icons (webfont)               |
| Fonts       | Inter (Google Fonts)                 |
| Styling     | Plain CSS (no Tailwind, no Bootstrap)|

---

## 3. Folder Structure

```
Desktop/
├── HRIS/                          ← Angular frontend (root)
│   ├── backend/                   ← Django backend (to be built)
│   ├── src/
│   │   ├── app/
│   │   │   ├── core/              ← guards, interceptors, services (future)
│   │   │   ├── shared/
│   │   │   │   └── navbar/        ← shared navbar component
│   │   │   │       ├── navbar.component.html
│   │   │   │       ├── navbar.component.ts
│   │   │   │       └── navbar.component.css
│   │   │   ├── features/
│   │   │   │   ├── landing/       ← public landing page
│   │   │   │   ├── login/         ← login page
│   │   │   │   ├── register/      ← register page
│   │   │   │   └── dashboard/     ← main authenticated dashboard
│   │   │   ├── app.routes.ts      ← all route definitions
│   │   │   ├── app.ts             ← root app component
│   │   │   └── app.html           ← just <router-outlet />
│   │   ├── assets/
│   │   │   ├── images/
│   │   │   ├── css/
│   │   │   └── js/
│   │   ├── styles.css             ← global styles (Inter font, resets)
│   │   └── index.html             ← Inter font import lives here
│   ├── angular.json
│   ├── package.json
│   └── tsconfig.json
```

---

## 4. Routing

Defined in `src/app/app.routes.ts`:

| Path         | Component           | Access     |
|--------------|---------------------|------------|
| `/`          | LandingComponent    | Public     |
| `/login`     | LoginComponent      | Public     |
| `/register`  | RegisterComponent   | Public     |
| `/dashboard` | DashboardComponent  | Auth (TBD) |
| `/**`        | redirectTo `/`      | —          |

> Route guards are not yet implemented. `isLoggedIn` is currently driven by route URL matching in `NavbarComponent` — needs to be replaced with a real `AuthService`.

---

## 5. Components

### 5.1 NavbarComponent
**Path:** `src/app/shared/navbar/`  
**Selector:** `<app-navbar>`  
**Used in:** all page components

**Behavior:**
- Uses a **3-column CSS grid** layout: brand left | links center | actions right
- Navbar is `position: fixed` — it overlaps page content and does not push layout down. All pages offset their top content by `60px` to compensate.
- Has two states controlled by `isLoggedIn: boolean`:
  - **Public state** (`isLoggedIn = false`): shows Home/Features/About links + Log in / Get started buttons
  - **Authenticated state** (`isLoggedIn = true`): shows current page name + search icon + bell icon + user pill with avatar
- `isLoggedIn` is set automatically by matching `e.url` against `authRoutes[]` on every `NavigationEnd` event — no manual toggle needed
- `currentPage` string is updated automatically via `Router.events` subscription on `NavigationEnd`
- Mobile (≤640px): hamburger menu shown, nav links and right actions hidden
- Mobile dropdown is `position: fixed; top: 60px` — overlays content, does not push layout
- `closeMenu()` is called on every mobile menu link tap for immediate close without waiting for `NavigationEnd`
- Icons use **Tabler Icons webfont** (`<i class="ti ti-*">`)

**Key properties:**
```typescript
isLoggedIn: boolean = false      // set by route match, TODO: replace with AuthService
currentPage: string = 'Dashboard'
menuOpen: boolean = false
private authRoutes = [
  '/dashboard', '/employees', '/attendance', '/leave',
  '/payroll', '/payslips', '/reports', '/settings'
]
```

**Key methods:**
```typescript
toggleMenu(): void   // opens/closes mobile hamburger menu
closeMenu(): void    // immediately closes mobile menu (used on link taps)
logout(): void       // sets isLoggedIn = false, navigates to /
```

---

### 5.2 LandingComponent
**Path:** `src/app/features/landing/`  
**Route:** `/`

**Sections:**
- Hero: eyebrow text, H1 headline, divider, subtitle, two CTA buttons (Get started → `/register`, Log in → `/login`)
- Features grid: 6 feature cards rendered via `*ngFor` from a `features[]` array in the `.ts` file
- Footer: copyright line

**Responsive behavior:**
- Hero `padding-top: calc(60px + 4rem)` to clear fixed navbar
- Buttons stack vertically and stretch full-width at ≤640px
- Features grid: 3 columns (desktop) → 2 columns (≤768px) → 2 columns (≤640px) → 1 column (≤400px)
- `h1` uses `clamp(28px, 5vw, 48px)` — no hard `<br>` tag

**Features array (in `.ts`):**
```typescript
features = [
  { title: 'Employee records',    desc: '...' },
  { title: 'Attendance tracking', desc: '...' },
  { title: 'Payroll',             desc: '...' },
  { title: 'Leave management',    desc: '...' },
  { title: 'Analytics',           desc: '...' },
  { title: 'Role-based access',   desc: '...' },
]
```

---

### 5.3 LoginComponent
**Path:** `src/app/features/login/`  
**Route:** `/login`

**Form fields:** email, password  
**Behavior:**
- Uses `FormsModule` with `[(ngModel)]` two-way binding
- `onSubmit()` currently navigates directly to `/dashboard` — needs real auth logic
- Links to `/register`

**Responsive behavior:**
- `.auth-wrap` uses `padding: calc(60px + 2rem) 1rem 2rem` to clear fixed navbar
- At ≤480px: `align-items: flex-start`, top padding becomes `calc(60px + 1.5rem)` so card is never clipped
- All inputs have `box-sizing: border-box` and `font-family: 'Inter'`

---

### 5.4 RegisterComponent
**Path:** `src/app/features/register/`  
**Route:** `/register`

**Form fields:** firstName, lastName, email, department (select), password, confirmPassword  
**Behavior:**
- Password match validation on submit (basic `alert()` — needs proper form validation)
- `onSubmit()` currently navigates to `/dashboard` — needs real auth logic
- Department options: Human Resources, Finance, Operations, IT
- Links to `/login`

**Responsive behavior:**
- `.auth-wrap` uses `padding: calc(60px + 2rem) 1rem 2rem` to clear fixed navbar
- First/last name row (`grid-template-columns: 1fr 1fr`) collapses to single column at ≤480px
- At ≤480px: `align-items: flex-start`, top padding becomes `calc(60px + 1.5rem)`
- All inputs and select have `box-sizing: border-box`, `font-family: 'Inter'`, `appearance: auto`

---

### 5.5 DashboardComponent
**Path:** `src/app/features/dashboard/`  
**Route:** `/dashboard`

**Layout:** Two-column CSS grid — sidebar (220px) + main content area  
**Top offset:** `.dash-layout` has `padding-top: 60px` to clear fixed navbar

**Sidebar:**
- `position: sticky; top: 60px; height: calc(100vh - 60px); overflow-y: auto` — stays pinned below navbar while main content scrolls
- Each item has a Tabler icon (`<i class="ti ti-* icon">`) alongside label text
- Hidden at ≤768px — replaced by mobile bottom nav

**Sidebar menu items with icons:**

| Section | Item | Icon |
|---|---|---|
| Main | Dashboard | `ti-layout-dashboard` |
| Main | Employees | `ti-users` |
| Main | Attendance | `ti-calendar-check` |
| Main | Leave | `ti-beach` |
| Finance | Payroll | `ti-cash` |
| Finance | Payslips | `ti-file-invoice` |
| System | Reports | `ti-chart-bar` |
| System | Settings | `ti-settings` |

**Active state:** controlled by `activeMenu: string`, set via `setMenu(name)` method

**Main content sections:**

| Section | Data source |
|---|---|
| Stat cards (4) | `stats[]` array in `.ts` |
| Recent employees | `recentEmployees[]` array in `.ts` |
| Leave requests | `leaveRequests[]` array with status badges |
| Attendance bars | `attendance[]` array with percent values |
| Quick actions | `quickActions[]` array of button labels |

**All data is currently hardcoded mock data** — needs to be replaced with API calls.

**Responsive behavior:**
- At ≤768px: sidebar hidden, layout collapses to single column, mobile bottom nav appears
- At ≤480px: main padding reduces to `1rem`, stats grid locks to `1fr 1fr`
- Mobile bottom nav: `position: fixed; bottom: 0` with 5 tabs — Home, People, Attend., Leave, Settings
- `.dash-layout` has `padding-bottom: 60px` at ≤768px so last panel is never hidden behind the bottom nav
- Bottom nav uses same `activeMenu` state and `setMenu()` method — no extra TypeScript needed

---

## 6. Styling Conventions

- **No CSS framework** — plain CSS per component
- **Font:** Inter (400, 500, 600) loaded via Google Fonts in `index.html`
- **Icons:** Tabler Icons webfont imported in `navbar.component.css` via CDN
- **Navbar height:** `60px` — used consistently across all `calc()` offset expressions
- **Navbar position:** `fixed` — pages offset their top content, not the layout height

**Color palette:**

| Token | Value | Usage |
|---|---|---|
| Text primary | `#111827` | headings, strong text |
| Text secondary | `#6b7280` | labels, muted text |
| Text tertiary | `#9ca3af` | hints, placeholders |
| Border default | `#e5e7eb` | all borders |
| Border light | `#d1d5db` | input borders |
| Surface | `#f3f4f6` | hover states, backgrounds |
| Page bg | `#f9fafb` | page background |
| Accent (dark) | `#111827` | primary buttons |
| White | `#ffffff` | cards, navbar |

**Border radius:** `8px` for inputs/buttons, `12px` for cards  
**Responsive breakpoints:** `400px` (very small), `480px` (mobile auth), `640px` (mobile nav), `768px` (tablet/sidebar)

**Box model rule:** All inputs, selects, buttons, and cards use `box-sizing: border-box` to prevent padding overflow in grid layouts.

**Font family rule:** All `<input>`, `<select>`, and `<button>` elements explicitly set `font-family: 'Inter', sans-serif` to prevent browser default fallback.

---

## 7. What Is Not Yet Built

| Feature | Status | Notes |
|---|---|---|
| AuthService | ❌ Not built | `isLoggedIn` driven by route URL match in navbar |
| Route guards | ❌ Not built | `/dashboard` is publicly accessible |
| Django backend | ❌ Not built | `backend/` folder exists but is empty |
| API integration | ❌ Not built | All data is mock/hardcoded |
| Form validation | ❌ Partial | Only basic password match check, no field-level errors |
| Employees page | ❌ Not built | Sidebar + bottom nav item exists, no route/component |
| Attendance page | ❌ Not built | Sidebar + bottom nav item exists, no route/component |
| Leave page | ❌ Not built | Sidebar + bottom nav item exists, no route/component |
| Payroll page | ❌ Not built | Sidebar item exists, no route/component |
| Payslips page | ❌ Not built | Sidebar item exists, no route/component |
| Reports page | ❌ Not built | Sidebar item exists, no route/component |
| Settings page | ❌ Not built | Sidebar + bottom nav item exists, no route/component |
| Notifications | ❌ Not built | Bell icon in navbar, no logic |
| Search | ❌ Not built | Search icon in navbar, no logic |
| User profile | ❌ Not built | Avatar pill in navbar, no dropdown |

---

## 8. Planned User Roles

| Role | Access Level |
|---|---|
| Superadmin | Full system access |
| HR / Staff | Employee management, leave, payroll |
| Reviewer | View and approve leave/requests |
| Employee | Own profile, leave requests, payslips |

---

## 9. Developer Notes for AI

- All components are **standalone** (Angular 21) — no NgModules
- Import `CommonModule` for `*ngIf`, `*ngFor` in every component
- Import `FormsModule` for any form with `[(ngModel)]`
- Import `RouterModule` for `routerLink` and `routerLinkActive`
- Import `NavbarComponent` explicitly in each page component that uses `<app-navbar>`
- The `app.html` file contains only `<router-outlet />` — do not add anything else there
- **Navbar is `position: fixed`** — when adding new pages, always offset top content by `calc(60px + desired-padding)`, never use `min-height: calc(100vh - 60px)`
- **Auth state is route-driven** — add any new authenticated routes to the `authRoutes` array in `navbar.component.ts`
- When adding new pages: (1) create component in `features/`, (2) add route to `app.routes.ts`, (3) add to `authRoutes[]` in navbar if authenticated, (4) add sidebar item in `dashboard.component.html` if needed, (5) add to mobile bottom nav if it's a primary page
- Backend folder is at `HRIS/backend/` — Django project should be initialized there with `django-admin startproject hris .`

---

## 10. How to Run

```bash
# Navigate to project
cd Desktop/HRIS

# Install dependencies (first time only)
npm install

# Start dev server
ng serve

# Open in browser
http://localhost:4200
```

---

*This document should be kept updated as the system grows.*
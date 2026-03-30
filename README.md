# 💰 Hamro Paisa — Frontend

> A production-style digital wallet frontend with role-based dashboards, idempotency-safe transfers, and silent JWT refresh — consuming the Hamro Paisa Spring Boot API end to end.

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-Deployed-000000?style=flat-square&logo=vercel&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)

---

## 📌 Overview

Hamro Paisa is the frontend client for the [Digital Wallet & Money Transfer API](https://github.com/your-username/digital-wallet-api). It is a single-page application built with React 18, Vite, TypeScript, Tailwind CSS 4, and Font Awesome — giving users a complete digital wallet experience from registration to peer-to-peer transfer, monthly statements, and role-based admin controls.

### What makes this production-grade

- **Feature-based architecture** — each domain (auth, wallet, transfer, statement, profile, admin) is a self-contained module with its own components, hooks, services, types, and schemas. Features never import from each other.
- **Typed service layer** — components never call Axios directly. Every API call is a typed function in a feature's `services/` file. Zod schemas validate every response at the boundary.
- **Silent token refresh** — Axios response interceptors catch 401/403, silently refresh the access token using the stored refresh token, and replay the original request. Components never handle auth errors manually.
- **Server state vs client state** — React Query owns all data from the API. Zustand owns only the auth session (tokens, user profile). Local state handles UI-only concerns.
- **Idempotency on every mutation** — transfer and deposit forms generate a UUID on mount via `crypto.randomUUID()`. Network retries never create duplicate transactions.
- **Role-based navigation** — the Sidebar renders different nav items per role. `ProtectedRoute` and `RoleGuard` enforce access at the router level.
- **Absolute imports everywhere** — the `@/` alias resolves to `src/`. No `../../../` relative paths anywhere in the codebase.

---

## 🛠 Tech Stack

| Dependency | Version | Purpose |
|---|---|---|
| React | 18.x | UI library. Functional components and hooks only — no class components. |
| Vite | 5.x | Build tool and dev server. Sub-second HMR, native ESM, optimised production bundles. |
| TypeScript | 5.x | Strict mode enabled. All types explicit — no implicit any. |
| Tailwind CSS | 4.x | Utility-first CSS. All styling via class names — no custom CSS files except the root entry point. |
| Font Awesome | 6.x | Icons imported individually — never the full barrel. Tree-shaking keeps the bundle lean. |
| React Router | 7.x | Client-side routing with nested layouts and data loaders. |
| React Query | 5.x | Server state management. Caching, background refetch, optimistic updates. |
| Axios | 1.x | HTTP client. One shared instance with request and response interceptors. |
| Zustand | 5.x | Client state management. Auth session with `persist` middleware. |
| React Hook Form | 7.x | Form state management. Minimal re-renders. Integrated with Zod via resolver. |
| Zod | 4.x | TypeScript-first schema validation. Single source of truth for all form rules. |
| date-fns | 4.x | Date formatting and arithmetic. Never native Date methods in display logic. |
| clsx + tailwind-merge | 2.x | Conditional and deduplicated Tailwind class merging via `cn()` utility. |
| react-hot-toast | 2.x | Toast notifications for mutations, errors, and session expiry. |
| Vitest | 4.x | Unit and integration test runner. Vite-native — no extra config required. |
| Testing Library | 16.x | Component testing. Queries by role and label — never by class name. |
| MSW | 2.x | Mock Service Worker. Intercepts API calls in tests. |

---

## 📁 Project Structure

Feature-based at the top level. Every feature module is a vertical slice — components, hooks, service calls, types, schemas, and pages all live together inside the feature. Shared UI primitives, layout shells, and the Axios instance live in `shared/`.
```
src/
├── app/
│   ├── App.tsx                     # Root component, QueryClientProvider, RouterProvider
│   ├── router.tsx                  # All route definitions in one file
│   └── queryClient.ts              # React Query client with default options
│
├── features/
│   ├── auth/
│   │   ├── components/             # LoginForm, RegisterForm
│   │   ├── hooks/                  # useAuth (login, register, logout mutations)
│   │   ├── services/               # auth.service.ts — typed API calls for /auth/**
│   │   ├── store/                  # auth.store.ts — Zustand with persist middleware
│   │   ├── schemas/                # auth.schemas.ts — Zod schemas for all auth forms
│   │   ├── types/                  # auth.types.ts
│   │   ├── pages/                  # LoginPage, RegisterPage
│   │   └── index.ts                # Barrel export
│   │
│   ├── wallet/
│   │   ├── components/             # BalanceCard, DepositModal, LedgerTable
│   │   ├── hooks/                  # useWallet, useLedgerEntries, useDeposit
│   │   ├── services/               # wallet.service.ts
│   │   ├── schemas/                # depositSchema
│   │   ├── types/                  # WalletResponse, LedgerEntryResponse
│   │   ├── pages/                  # DashboardPage, WalletPage
│   │   └── index.ts
│   │
│   ├── transfer/
│   │   ├── components/             # TransferForm, TransferHistory, TransferStatusBadge
│   │   ├── hooks/                  # useTransfer, useTransferHistory, useTransferDetail
│   │   ├── services/               # transfer.service.ts
│   │   ├── schemas/                # transferSchema
│   │   ├── types/                  # TransferRequest, TransferResponse
│   │   ├── pages/                  # TransferPage, TransferDetailPage
│   │   └── index.ts
│   │
│   ├── statement/
│   │   ├── components/             # StatementList
│   │   ├── hooks/                  # useStatements
│   │   ├── services/               # statement.service.ts (blob download)
│   │   ├── types/                  # StatementResponse
│   │   ├── pages/                  # StatementPage
│   │   └── index.ts
│   │
│   ├── profile/
│   │   ├── components/             # UpdateProfileForm, KycForm, SetPinForm
│   │   ├── hooks/                  # useProfile, useUpdateProfile, useSetPin, useSubmitKyc
│   │   ├── services/               # profile.service.ts
│   │   ├── schemas/                # updateProfileSchema, setPinSchema, kycSchema
│   │   ├── types/                  # UserProfile, UpdateProfileRequest
│   │   ├── pages/                  # ProfilePage
│   │   └── index.ts
│   │
│   └── admin/
│       ├── components/             # UserTable
│       ├── hooks/                  # useAdminUsers, useLockUser, useUpdateKycStatus...
│       ├── services/               # admin.service.ts
│       ├── types/                  # AdminUser, AdminWallet, AdminTransfer, AuditLog
│       ├── pages/                  # AdminUsersPage, AdminWalletsPage, AdminTransfersPage
│       │                           # AuditLogsPage, FlaggedAccountsPage
│       └── index.ts
│
├── shared/
│   ├── components/
│   │   ├── ui/                     # Button, Input, Modal, Badge, Spinner
│   │   │                           # Pagination, EmptyState, Toast
│   │   ├── layout/                 # AppLayout, AuthLayout, Sidebar, Topbar
│   │   └── guards/                 # ProtectedRoute, RoleGuard
│   ├── hooks/                      # useDebounce, usePagination, useToast
│   ├── lib/
│   │   ├── axios.ts                # Axios instance + request/response interceptors
│   │   ├── queryKeys.ts            # All React Query key factories
│   │   └── utils.ts                # cn(), formatCurrency(), formatDate()
│   └── constants/
│       └── app.constants.ts        # ROLES, DEFAULT_PAGE_SIZE, TOKEN_KEY
│
└── mocks/
    ├── handlers.ts                 # MSW handlers for all API endpoints
    ├── server.ts                   # Node server for Vitest
    └── browser.ts                  # Browser worker for dev
```

---

## 🔌 API Integration

Integrates with the [Digital Wallet & Money Transfer API](https://github.com/your-username/digital-wallet-api) — a Spring Boot backend with:

- JWT authentication with refresh token rotation and revocation
- Double-entry ledger accounting — balance computed from SUM queries, never stored as a column
- Idempotency-safe P2P transfers
- Role-based access control (USER / ADMIN / COMPLIANCE_OFFICER)
- Rate limiting with Bucket4j (5 transfers/min per user, 10 logins/min per IP)
- Flyway database migrations on PostgreSQL 17

### Token Lifecycle
```
Login ──► store accessToken + refreshToken in Zustand (persisted to localStorage)
         │
Request ─► Axios request interceptor attaches Authorization: Bearer {accessToken}
         │
401/403 ─► Response interceptor calls POST /auth/refresh
         │
         ├── Success ──► update Zustand tokens, replay original request (invisible to component)
         └── Failure ──► clear Zustand store, redirect to /login
```

---

## 🔒 Role-Based Access

| Role | Landing Page | Access |
|---|---|---|
| `USER` | `/dashboard` | Dashboard, Wallet, Transfers, Statements, Profile |
| `ADMIN` | `/admin/users` | User management, Wallet management, Transfer reversals |
| `COMPLIANCE_OFFICER` | `/compliance/audit-logs` | Audit logs, Flagged accounts |

Route guards enforce access at two levels:
- `ProtectedRoute` — redirects unauthenticated users to `/login`
- `RoleGuard` — redirects authenticated users without the required role to their landing page

---

## ✅ Prerequisites

| Requirement | Version |
|---|---|
| Node.js | 20+ |
| npm | 9+ |
| Backend API | Running on port 8080 |

---

## 🔧 Environment Variables

| Variable | Description | Example |
|---|---|---|
| `VITE_API_BASE_URL` | Backend API base URL | `http://localhost:8080/api/v1` |
| `VITE_APP_NAME` | Application display name | `Hamro Paisa` |

> Only variables prefixed with `VITE_` are exposed to the browser bundle. Never commit `.env.local` or `.env.production`.

---

## 🚀 Local Setup

**1. Clone the repository**
```bash
git clone https://github.com/your-username/hamro-paisa-web.git
cd hamro-paisa-web
```

**2. Install dependencies**
```bash
npm install
```

**3. Create environment file**
```bash
cp .env.example .env.local
```

Edit `.env.local`:
```env
VITE_API_BASE_URL=http://localhost:8080/api/v1
VITE_APP_NAME=Hamro Paisa
```

**4. Start the backend**

Make sure the [Digital Wallet API](https://github.com/your-username/digital-wallet-api) is running on port 8080 with the `dev` profile active.

**5. Start the development server**
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## 📜 Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Type-check and build production bundle to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run type-check` | Run TypeScript compiler without emitting |
| `npm run lint` | Run ESLint across all TypeScript files |
| `npm run lint:fix` | Auto-fix fixable lint errors |
| `npm run format` | Format all files with Prettier |
| `npm run test` | Run tests in watch mode |
| `npm run test:run` | Run all tests once (CI mode) |
| `npm run test:coverage` | Run tests with coverage report |

---

## 🐳 Docker

The frontend is served as static files from an Nginx container.
```dockerfile
# Stage 1 — build
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2 — serve
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
```

Add to `docker-compose.yml` alongside the Spring Boot API and PostgreSQL:
```yaml
frontend:
  build: ./hamro-paisa-web
  ports:
    - "3000:80"
  depends_on:
    - app
```

---

## 🧪 Testing
```bash
# Run all tests
npm run test:run

# Run with coverage
npm run test:coverage
```

| Layer | Target | Tool |
|---|---|---|
| Utility functions | > 95% | Vitest |
| Custom hooks | > 85% | Vitest + renderHook |
| Form components | > 80% | React Testing Library + MSW |
| Service functions | > 85% | Vitest + Axios mock |

API calls in tests are intercepted by MSW handlers in `src/mocks/handlers.ts`. MSW runs in Node mode for Vitest — no browser required.

---

## 🌐 Deployment

The frontend is deployed on **Vercel**. Every push to `main` triggers an automatic deployment.

**Required environment variable in Vercel dashboard:**
```
VITE_API_BASE_URL = https://digital-wallet-api-yumj.onrender.com
VITE_APP_NAME    = Hamro Paisa
```

**Manual deploy:**
```bash
npm run build
vercel --prod
```

---

## 🔗 Links

| Resource | URL |
|---|---|
| Live Demo | https://hamro-paisa-web.vercel.app |
| Backend Repository | https://github.com/your-username/digital-wallet-api |
| API Documentation | https://your-api.onrender.com/swagger-ui/index.html |

---

## 📊 HTTP Status Code Handling

| Code | Handled by | Action |
|---|---|---|
| 400 | Form components via `setError` | Field-level validation errors displayed |
| 401 | Axios response interceptor | Silent token refresh attempted |
| 403 | Axios response interceptor | Silent token refresh attempted |
| 404 | React Query `onError` | Toast error shown |
| 409 | useMutation `onError` | Toast — duplicate transfer or conflict |
| 423 | useMutation `onError` | Toast — account locked message |
| 429 | useMutation `onError` | Toast — rate limit message |
| 500 | Axios normaliseError | Generic error toast |

---

## 👤 Author

**Yunesh Timsina**
yuneshtimsina@gmail.com

---

*Hamro Paisa Frontend — v1.0.0 — March 2026*
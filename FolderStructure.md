project/
│
├── middleware
|   ├── middleware.js
│
├── app/
│   ├── (auth)/
│   │   ├── login/page.jsx
│   │   ├── forgot-password/page.jsx
│   │   ├── reset-password/page.jsx
│   │   └── layout.jsx
│   │
│   ├── (dashboard)/
│   │   ├── layout.jsx               # يحتوي على Sidebar + Navbar
│   │   ├── page.jsx                 # Dashboard Home
│   │
│   │   ├── clients/
│   │   │   ├── page.jsx
│   │   │   └── [id]/page.jsx
│   │
│   │   ├── employees/
│   │   │   ├── page.jsx
│   │   │   └── [id]/page.jsx
│   │
│   │   ├── projects/
│   │   │   ├── page.jsx
│   │   │   └── [id]/page.jsx
│   │
│   │   ├── messages/
│   │   │   ├── page.jsx
│   │   │   └── [id]/page.jsx
│   │
│   │   ├── pages/
│   │   │   ├── page.jsx
│   │   │   ├── new/page.jsx
│   │   │   └── [id]/page.jsx
│   │
│   │   ├── settings/page.jsx
│   │   ├── account/page.jsx
│   │
│   │   └── api/ (اختياري)
│   │
│   └── globals.css
│
├── components/
│   ├── ui/                
│   ├── layout/            # Sidebar / Navbar / DashboardShell
│   ├── tables/            # ProjectTable / EmployeeTable / …
│   ├── forms/             # ProjectForm / ClientForm / …
│   ├── charts/            
│   └── shared/            
│
├── lib/
│   ├── api/               # Laravel API calls
│   │   ├── clients.js
│   │   ├── employees.js
│   │   ├── projects.js
│   │   ├── messages.js
│   │   ├── pages.js
│   │   └── auth.js
│   │
│   ├── hooks/             # React Query hooks
│   │   ├── useClients.js
│   │   ├── useProjects.js
│   │   ├── useEmployees.js
│   │   └── useAuth.js
│   │
│   ├── validators/        # zod schemas
│   │   ├── loginSchema.js
│   │   ├── projectSchema.js
│   │   └── userSchema.js
│   │
│   ├── utils/             # small helper functions
│   │   └── formatDate.js
│   │
│   └── constants/         # statuses, roles, fixed arrays
│       ├── projectStatus.js
│       └── roles.js
│
├── public/
│
├── .env
└── package.json

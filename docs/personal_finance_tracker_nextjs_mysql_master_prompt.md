# Personal Finance Tracker — Full Project Prompt

## Project Overview

Build a modern full-stack **Personal Finance Tracker** web application using:

- Next.js (App Router)
- TypeScript
- MySQL
- Prisma ORM
- Tailwind CSS
- shadcn/ui
- NextAuth/Auth.js authentication
- Zod validation
- React Hook Form
- Recharts for analytics

The application should support complete CRUD functionality for managing personal finances, including income, expenses, categories, budgets, and reports.

The UI should look modern, clean, responsive, and production-ready.

---

# Main Goals

The project should help users:

- Track income and expenses
- Organize transactions by category
- Monitor monthly budgets
- View financial analytics
- Search and filter transactions
- Manage profile settings
- Securely authenticate users

---

# Tech Stack

## Frontend

- Next.js 15+
- React 19+
- TypeScript
- Tailwind CSS
- shadcn/ui
- Lucide Icons
- Recharts
- React Hook Form
- Zod

## Backend

- Next.js Server Actions
- Route Handlers
- Prisma ORM
- MySQL

## Authentication

- Auth.js / NextAuth
- Credentials login
- Google OAuth (optional)

## Deployment

- Vercel (Frontend)
- PlanetScale / Railway / Neon MySQL

---

# Core Features

# 1. Authentication System

## Requirements

- User registration
- Login/logout
- Password hashing
- Session management
- Protected routes
- User profile page

## Pages

- /login
- /register
- /dashboard
- /profile

## Database Table

### users

Fields:

- id
- name
- email
- password
- image
- createdAt
- updatedAt

---

# 2. Dashboard

## Dashboard Features

Display:

- Total income
- Total expenses
- Current balance
- Recent transactions
- Expense breakdown chart
- Monthly spending chart
- Budget progress

## Dashboard Widgets

- Summary cards
- Pie chart
- Bar chart
- Line chart
- Recent activity table

---

# 3. Transactions CRUD

## Transaction Features

Users can:

- Create transaction
- Edit transaction
- Delete transaction
- View transaction details
- Search transactions
- Filter by:
  - category
  - type
  - date
  - amount

## Transaction Types

- Income
- Expense

## Database Table

### transactions

Fields:

- id
- userId
- categoryId
- title
- description
- amount
- type
- transactionDate
- createdAt
- updatedAt

---

# 4. Categories CRUD

## Category Features

Users can:

- Create categories
- Edit categories
- Delete categories
- Assign colors/icons

## Example Categories

- Food
- Salary
- Transport
- Entertainment
- Bills
- Investment

## Database Table

### categories

Fields:

- id
- userId
- name
- color
- icon
- createdAt

---

# 5. Budget Management

## Budget Features

Users can:

- Create monthly budgets
- Edit budgets
- Delete budgets
- Track spending progress
- Receive warnings when near limit

## Database Table

### budgets

Fields:

- id
- userId
- categoryId
- amount
- month
- year
- createdAt

---

# 6. Analytics & Reports

## Features

Display:

- Monthly expense trends
- Income vs expenses
- Top spending categories
- Savings trends
- Budget usage

## Charts

- Pie chart
- Area chart
- Line chart
- Bar chart

---

# 7. Search & Filtering

## Features

Users can filter transactions by:

- Date range
- Category
- Income/Expense
- Amount range
- Keywords

---

# 8. Pagination

## Requirements

- Paginate transactions
- Infinite scroll optional
- Server-side pagination

---

# 9. Responsive Design

## Requirements

- Mobile responsive
- Tablet responsive
- Desktop optimized
- Dark mode support

---

# Folder Structure

```txt
src/
 ├── app/
 │    ├── (auth)/
 │    ├── dashboard/
 │    ├── transactions/
 │    ├── categories/
 │    ├── budgets/
 │    ├── api/
 │    └── layout.tsx
 │
 ├── components/
 │    ├── ui/
 │    ├── charts/
 │    ├── forms/
 │    ├── dashboard/
 │    └── shared/
 │
 ├── lib/
 │    ├── prisma.ts
 │    ├── auth.ts
 │    ├── validations/
 │    └── utils.ts
 │
 ├── actions/
 ├── hooks/
 ├── types/
 └── prisma/
```

---

# Prisma Schema Design

```prisma
model User {
  id           String        @id @default(cuid())
  name         String?
  email        String        @unique
  password     String
  image        String?
  transactions Transaction[]
  categories   Category[]
  budgets      Budget[]
  createdAt    DateTime      @default(now())
  updatedAt    DateTime      @updatedAt
}

model Category {
  id           String         @id @default(cuid())
  name         String
  color        String?
  icon         String?
  userId       String
  user         User           @relation(fields: [userId], references: [id])
  transactions Transaction[]
  budgets      Budget[]
  createdAt    DateTime       @default(now())
}

model Transaction {
  id              String   @id @default(cuid())
  title           String
  description     String?
  amount          Float
  type            String
  transactionDate DateTime
  userId          String
  categoryId      String
  user            User     @relation(fields: [userId], references: [id])
  category        Category @relation(fields: [categoryId], references: [id])
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
}

model Budget {
  id         String   @id @default(cuid())
  amount     Float
  month      Int
  year       Int
  userId     String
  categoryId String
  user       User     @relation(fields: [userId], references: [id])
  category   Category @relation(fields: [categoryId], references: [id])
  createdAt  DateTime @default(now())
}
```

---

# CRUD Requirements

## Create

- Add transactions
- Add categories
- Add budgets

## Read

- Fetch dashboard data
- Fetch transaction history
- Fetch reports

## Update

- Edit transactions
- Edit budgets
- Edit profile

## Delete

- Delete transactions
- Delete categories
- Delete budgets

---

# Validation Rules

Use Zod validation.

## Transaction Validation

- Title required
- Amount must be positive
- Category required
- Date required

## Auth Validation

- Valid email
- Password minimum 6 characters

---

# UI/UX Requirements

## Design Style

- Minimal
- Modern SaaS dashboard
- Rounded cards
- Soft shadows
- Clean spacing
- Smooth animations

## Components

- Sidebar navigation
- Top navbar
- Modal forms
- Toast notifications
- Loading skeletons
- Empty states

---

# Suggested shadcn/ui Components

Use:

- Card
- Table
- Dialog
- Dropdown Menu
- Button
- Form
- Input
- Select
- Tabs
- Tooltip
- Sheet
- Calendar

---

# API / Server Actions

## Transactions

- createTransaction()
- updateTransaction()
- deleteTransaction()
- getTransactions()

## Categories

- createCategory()
- updateCategory()
- deleteCategory()

## Budgets

- createBudget()
- updateBudget()
- deleteBudget()

---

# Security Requirements

- Hash passwords using bcrypt
- Protect server actions
- Validate user ownership
- Prevent unauthorized CRUD access
- Sanitize inputs

---

# Performance Optimizations

- Server Components
- Suspense
- Lazy loading charts
- Pagination
- Database indexing
- Optimistic UI updates

---

# Advanced Features (Optional)

## Level 2 Features

- CSV export
- Excel export
- PDF reports
- Recurring transactions
- Multi-currency support
- Notifications
- Savings goals
- Attach receipts/images

## Level 3 Features

- AI spending insights
- OCR receipt scanning
- Real-time sync
- Shared family accounts
- PWA support

---

# Recommended Packages

```bash
npm install prisma @prisma/client
npm install next-auth
npm install bcryptjs
npm install zod
npm install react-hook-form
npm install @hookform/resolvers
npm install recharts
npm install lucide-react
npm install sonner
npm install date-fns
```

---

# Development Roadmap

## Phase 1

- Project setup
- Database connection
- Authentication
- Basic UI layout

## Phase 2

- Transactions CRUD
- Categories CRUD
- Dashboard summary

## Phase 3

- Budgets
- Charts
- Analytics
- Filtering

## Phase 4

- Optimization
- Deployment
- Testing
- Advanced features

---

# Final Goal

Build a production-quality finance tracker that demonstrates:

- Full-stack Next.js development
- MySQL database design
- CRUD operations
- Authentication
- Modern UI/UX
- Scalable architecture
- Real-world SaaS patterns

The final application should be portfolio-ready and suitable for showcasing full-stack engineering skills.


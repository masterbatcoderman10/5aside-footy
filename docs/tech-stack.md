# 5Aside Footy - Technology Stack Specification

## 1. Overview

This document defines the technology stack for the "5Aside Footy" application. The selection prioritizes a modern, mobile-first experience, type safety, and a cost-effective serverless architecture suitable for a closed user group.

## 2. Frontend

### 2.1 Core Framework
- **Framework**: **Next.js 14+ (App Router)**
  - *Reasoning*: Provides Server-Side Rendering (SSR) for shareable link previews (critical for WhatsApp/iMessage sharing), robust routing, and built-in API capabilities.
- **Library**: **React 18+**
- **Language**: **TypeScript** (Strict mode enabled)
- **Functional Logic**: **Effect-TS** (`effect`)
  - *Reasoning*: For type-safe error handling, async flow control, and robust business logic implementation.

### 2.2 UI & Styling
- **Styling Engine**: **Tailwind CSS**
  - *Reasoning*: Utility-first CSS for rapid, consistent mobile-first styling.
- **Component Library**: **shadcn/ui**
  - *Reasoning*: Provides high-quality, accessible, and customizable components (Radix UI under the hood) that integrate seamlessly with Tailwind. Gives a polished, "app-like" feel out of the box.
- **Icons**: **Lucide React** (standard with shadcn/ui)
- **Animation**: **Framer Motion** (for smooth transitions and micro-interactions)

### 2.3 State Management
- **Server State**: **TanStack Query (React Query)** or Next.js Cache
  - *Reasoning*: Efficient data fetching, caching, and synchronization with Supabase.
- **Client State**: React Context / `zustand` (if complex global client state is needed, though likely minimal).

---

## 3. Backend & API

### 3.1 Architecture
- **Type**: **Serverless (Next.js API Routes)**
  - *Reasoning*: Simplifies deployment (same repo as frontend), zero-config scaling on Vercel, and free tier availability.
- **Runtime**: Node.js (Vercel Serverless Functions)

### 3.2 Authentication
- **Provider**: **Supabase Auth**
- **Method**: **Phone Number (OTP)**
- **Integration**: `@supabase/auth-helpers-nextjs` for secure server-side session management and middleware protection.

---

## 4. Database & Storage

### 4.1 Core Database
- **Platform**: **Supabase (PostgreSQL)**
- **ORM/Access**: **Supabase JS Client** (typed via `supabase-js`)
- **Schema Management**: Supabase Migrations
- **Real-time**: Supabase Realtime (optional, for live updates if needed later).

### 4.2 File Storage
- **Service**: **Supabase Storage**
- **Usage**: Storing player profile pictures.

---

## 5. Hosting & DevOps

### 5.1 Deployment
- **Platform**: **Vercel**
  - *Reasoning*: Native Next.js support, zero-config CI/CD, and generous "Hobby" free tier for non-commercial projects.
  - *Features*: Automatic HTTPS, Edge Network, Preview Deployments for PRs.

### 5.2 Version Control
- **System**: Git
- **Repository Host**: GitHub (connected to Vercel for auto-deployment).

---

## 6. Testing & Quality

- **Linting**: ESLint (Next.js config)
- **Formatting**: Prettier
- **Type Checking**: TypeScript (`tsc`)
- **Unit/Integration Tests**: **Vitest** + **React Testing Library**

---

## 7. Summary Table

| Category | Technology |
|----------|------------|
| **Frontend** | Next.js (App Router), React, TypeScript |
| **Styling** | Tailwind CSS, shadcn/ui |
| **Logic/Safety** | Effect-TS |
| **Backend** | Next.js API Routes (Serverless) |
| **Database** | Supabase (PostgreSQL) |
| **Auth** | Supabase Auth (Phone OTP) |
| **Hosting** | Vercel |

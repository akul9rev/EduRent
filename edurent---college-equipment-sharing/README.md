# EduRent — Multi-College Educational Infrastructure Sharing Network

> **Access the equipment you need. Without buying it.**  
> EduRent is a multi-college educational infrastructure-sharing platform that connects university students with specialized laboratory hardware sitting unused outside scheduled lab hours.

---

## 🌟 The Core Concept & Problem Solved

### The Challenge
Engineering and science students frequently need high-end specialized equipment (e.g., 500MHz oscilloscopes, SLA 3D printers, thermal imaging cameras, edge AI hardware) for short-term capstones, thesis experiments, research papers, and hackathon prototypes. However, individual students cannot justify spending thousands of dollars purchasing gear for a few days of work. Meanwhile, participating universities possess millions in calibrated laboratory hardware that remains idle during off-peak hours.

### The EduRent Solution
EduRent establishes an inter-university sharing network allowing:
- **Students** to discover, filter, and request temporary borrowing access for equipment across their home campus and partner universities.
- **Participating Colleges & Lab Managers** to list equipment, enforce access policies (`OPEN`, `PARTNER_ONLY`, `OWN_COLLEGE_ONLY`), review borrowing requests, issue digital pickup passes, and track inventory utilization.

---

## 🚀 Key Features

### Student Application
- **Squarespace-Style Luxury Editorial Aesthetics**: Stark monochrome black-and-white theme (`#000000`), Syne headline typography, sharp rectangular block CTAs (`btn-sqsp-primary`), uppercase letter tracking (`tracking-[0.18em] font-mono`), and responsive layout.
- **Multi-College Discovery Engine**: Switch between **MY CAMPUS** inventory and **NEARBY & PARTNER CAMPUSES** across participating institutions.
- **Access Policy Framework**:
  - `OPEN`: Available to eligible students from all participating universities.
  - `PARTNER_ONLY`: Available to home campus and authorized partner university students.
  - `OWN_COLLEGE_ONLY`: Reserved strictly for home campus students.
- **Security-Gated Digital Pickup Pass**:
  - Pickup location, building, room, and contact info are locked (`403 Forbidden` / Security Gate) until laboratory administrator approval.
  - Generates a digital pass with authorization code, student ID verification, and visual QR element after approval.
- **Real-time Live Activity Ticker & Notifications**: Student alerts for request submissions, approvals, rejections, and pickup readiness.

### Admin & Lab Manager Portal (`/admin`)
- **Single-Institution Security Isolation**: Restricted view where lab administrators only see equipment and borrowing requests belonging exclusively to their active campus.
- **Overview Dashboard (`/admin`)**: Total equipment, available count, active rentals, pending request queue, and utilization stats.
- **Inventory Management (`/admin/equipment`)**: List new equipment, upload technical specifications, set rental rates & security deposits, configure access policies, and toggle availability.
- **Permission Request Queue (`/admin/requests`)**: Review pending requests, issue pickup passes, provide rejection reasons, and process returns.
- **College Network (`/admin/colleges`)**: Super Admin management of participating colleges and inter-university partner agreements.
- **User Directory (`/admin/users`)**: Role assignment (`STUDENT`, `LAB_MANAGER`, `COLLEGE_ADMIN`, `SUPER_ADMIN`) and account activation.

---

## 🛠️ Technology Stack & Architecture

```
edurent---college-equipment-sharing/
├── server/                      # Node.js + Express REST API Backend
│   ├── config/db.js             # Mongoose MongoDB Connection
│   ├── controllers/             # Auth, College, Equipment, Request, Notification, User Controllers
│   ├── middleware/              # JWT Auth (authenticate, authorizeRole) & Error Handler
│   ├── models/                  # User, College, Equipment, RentalRequest, Notification Schemas
│   ├── routes/                  # Express API Routes (/api/auth, /api/equipment, /api/requests, etc.)
│   ├── seed/seed.js             # Seed Script (5 Colleges, 10 Users, 20 Items, 15 Requests)
│   └── app.js & server.js       # Express App Server Entry (Port 5000)
├── src/                         # React 19 + TypeScript + Tailwind CSS Frontend
│   ├── components/              # Navbar, EquipmentCard, RentalRequestModal, PickupPass, AdminNavbar
│   ├── context/AppContext.tsx   # Central Reactive App State & API Synchronization
│   ├── pages/                   # LandingPage, EquipmentFeed, EquipmentDetail, MyRequests, PickupDetails
│   │   └── admin/               # AdminDashboard, AdminEquipment, AdminRequests, AdminColleges, AdminUsers
│   ├── services/apiService.ts   # REST API Client Service (Fetch wrapper with JWT headers)
│   └── index.css                # Squarespace Styling System & Syne Google Font Import
```

---

## 💻 Quickstart & Local Setup

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm** or **bun** package manager

### 1. Installation
Clone the repository and install dependencies:
```bash
git clone https://github.com/your-username/edurent.git
cd edurent---college-equipment-sharing
npm install
```

### 2. Environment Configuration
Copy `.env.example` to `.env` and fill in your MongoDB and Cloudinary credentials:
```bash
cp .env.example .env
```
Example `.env`:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/edurent_db
JWT_SECRET=edurent_super_secret_jwt_key_2026_hackathon

# Cloudinary Credentials (https://cloudinary.com)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### 3. Database Seeding
Populate the database with demo colleges, users, equipment items, and rental requests:
```bash
npm run seed
```

### 4. Start Backend REST Server
Run the Express backend API on port 5000:
```bash
npm run server
```

### 5. Start Frontend Dev Server
In a separate terminal, launch the Vite dev server:
```bash
npm run dev
```
Open `http://localhost:3000/` (or `http://localhost:3001/`) in your browser.

---

## 🔐 Demonstration Accounts & Credentials

For hackathon reviewers, pre-configured accounts across all 4 roles are available (Password for all accounts: `DemoPassword123!`):

| Role | Email | Campus | Privileges |
| :--- | :--- | :--- | :--- |
| **STUDENT** | `student@srmist.edu.in` | SRM IST | Browse equipment, submit requests, view pickup pass |
| **STUDENT (Partner)** | `priya@vit.ac.in` | VIT Vellore | Test inter-college partner access policy |
| **LAB_MANAGER** | `labadmin@srmist.edu.in` | SRM IST | List equipment, approve/reject requests, issue passes |
| **COLLEGE_ADMIN** | `admin@srmist.edu.in` | SRM IST | Oversee institution inventory & lab managers |
| **SUPER_ADMIN** | `superadmin@edurent.edu` | EduRent Network | Manage colleges, partner networks & platform users |

---

## 🤖 AI-Assisted Development Disclosure

In accordance with hackathon guidelines, this project utilized AI assistance during development:
- **Architecture & Scaffolding**: Assisting in Mongoose schema design, Express route structuring, and TypeScript interface definitions.
- **Squarespace Aesthetic Overhaul**: Tailoring Tailwind CSS utilities, custom Google Font integration (`Syne`), and monochrome design tokens.
- **Backend API & Middleware**: Assisting in JWT token generation, role authorization guards, and access policy validation rules.

---

## 📄 License
SPDX-License-Identifier: Apache-2.0

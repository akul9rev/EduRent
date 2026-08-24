# EduRent REST API Documentation

The **EduRent REST API Engine** manages multi-college educational equipment sharing, student borrowing requests, administrator approvals, digital pickup passes, and access policy enforcement.

---

## Base URL
`http://localhost:5000/api`

---

## Authentication & Headers

Protected endpoints require a JSON Web Token (JWT) sent in the Authorization header:
```http
Authorization: Bearer <your_jwt_token>
Content-Type: application.json
```

---

## Core Roles & Permissions Matrix

| Role | Browse & Request Equipment | Manage College Inventory | Approve / Reject Requests | Manage Colleges & Users |
| :--- | :---: | :---: | :---: | :---: |
| **STUDENT** | ✅ | ❌ | ❌ | ❌ |
| **LAB_MANAGER** | ✅ | ✅ | ✅ | ❌ |
| **COLLEGE_ADMIN** | ✅ | ✅ | ✅ | ✅ (College Users) |
| **SUPER_ADMIN** | ✅ | ✅ | ✅ | ✅ (All Platform) |

---

## Access Policy Rules Enforcement

1. **`OPEN`**:
   - Any authenticated student belonging to an active participating college can submit borrowing requests.
2. **`PARTNER_ONLY`**:
   - Student's college must match `equipment.college` OR be explicitly included in `equipment.allowedColleges`.
3. **`OWN_COLLEGE_ONLY`**:
   - Student's college must strictly equal `equipment.college`.

---

## API Endpoints

### 1. Authentication Endpoints (`/api/auth`)

#### `POST /api/auth/register`
Create a new student or lab manager account.
- **Request Body**:
  ```json
  {
    "name": "Aditya Verma",
    "email": "student@srmist.edu.in",
    "password": "Password123!",
    "college": "SRM IST",
    "department": "ECE",
    "year": "3rd Year",
    "studentId": "RA2111003010452",
    "role": "STUDENT"
  }
  ```
- **Response (201 Created)**:
  ```json
  {
    "success": true,
    "message": "Registration successful",
    "token": "eyJhbGciOiJIUzI1Ni...",
    "user": { "id": "64f1...", "name": "Aditya Verma", "email": "student@srmist.edu.in", "role": "STUDENT" }
  }
  ```

#### `POST /api/auth/login`
Authenticate user and obtain JWT token.
- **Request Body**:
  ```json
  {
    "email": "student@srmist.edu.in",
    "password": "Password123!"
  }
  ```

#### `GET /api/auth/me` *(Protected)*
Fetch current authenticated user profile.

---

### 2. Equipment Endpoints (`/api/equipment`)

#### `GET /api/equipment`
List and search equipment inventory.
- **Query Parameters**: `college`, `category`, `search`, `availability`, `condition`, `accessPolicy`, `minPrice`, `maxPrice`, `sort`, `page`, `limit`.
- **Response (200 OK)**:
  ```json
  {
    "success": true,
    "total": 20,
    "page": 1,
    "pages": 1,
    "equipment": [
      {
        "_id": "64f1a2...",
        "name": "Keysight Digital Oscilloscope",
        "category": "Electronics",
        "college": "SRM IST",
        "accessPolicy": "OPEN",
        "rentalPrice": 450,
        "securityDeposit": 2500
      }
    ]
  }
  ```

#### `GET /api/equipment/:id`
Fetch single equipment item by ID.

#### `POST /api/equipment` *(Protected: LAB_MANAGER, COLLEGE_ADMIN, SUPER_ADMIN)*
List a new equipment item into campus inventory.

#### `PUT /api/equipment/:id` *(Protected: LAB_MANAGER, COLLEGE_ADMIN, SUPER_ADMIN)*
Update equipment attributes.

#### `PATCH /api/equipment/:id/status` *(Protected: LAB_MANAGER, COLLEGE_ADMIN, SUPER_ADMIN)*
Update availability status (`AVAILABLE`, `LIMITED`, `UNAVAILABLE`, `MAINTENANCE`).

---

### 3. Rental Request Endpoints (`/api/requests`)

#### `POST /api/requests` *(Protected: STUDENT)*
Submit a borrowing request for equipment.
- **Server Validations Executed**:
  1. Access Policy Check (`OPEN`, `PARTNER_ONLY`, `OWN_COLLEGE_ONLY`).
  2. Maximum rental duration check (`durationDays <= maxRentalDays`).
  3. Overlapping booking check for single-unit items.
  4. Server-side rental fee & security deposit calculation.
- **Request Body**:
  ```json
  {
    "equipmentId": "64f1a2...",
    "startDate": "2026-08-26",
    "endDate": "2026-08-29",
    "purpose": "Transient signal testing for senior design thesis.",
    "courseOrProject": "EE401 Capstone"
  }
  ```

#### `GET /api/requests/my` *(Protected)*
Fetch student's submitted requests.

#### `GET /api/requests/manage` *(Protected: LAB_MANAGER, COLLEGE_ADMIN, SUPER_ADMIN)*
Fetch request queue for lab administrator's campus.

#### `PATCH /api/requests/:id/approve` *(Protected: LAB_MANAGER, COLLEGE_ADMIN, SUPER_ADMIN)*
Approve a pending request and issue digital pickup pass.

#### `PATCH /api/requests/:id/reject` *(Protected: LAB_MANAGER, COLLEGE_ADMIN, SUPER_ADMIN)*
Reject a request with mandatory rejection reason.

#### `GET /api/requests/:id/pickup` *(Protected)*
Fetch digital pickup pass and lab checking location. Returns HTTP `403 Forbidden` if request status is not `APPROVED` or `ACTIVE`.

#### `PATCH /api/requests/:id/return` *(Protected: LAB_MANAGER, COLLEGE_ADMIN, SUPER_ADMIN)*
Mark returned equipment as completed and record condition notes.

---

### 4. College Endpoints (`/api/colleges`)

#### `GET /api/colleges`
Fetch participating colleges list.

#### `GET /api/colleges/:id/equipment`
Fetch equipment inventory listed by a specific college.

---

### 5. Notification Endpoints (`/api/notifications`)

#### `GET /api/notifications` *(Protected)*
Fetch recipient notifications.

#### `PATCH /api/notifications/:id/read` *(Protected)*
Mark single notification as read.

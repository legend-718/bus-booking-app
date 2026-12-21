# 🚌 Bus Booking System — Backend API

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL_8.0-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=JSON%20web%20tokens&logoColor=white)

A secure, modular **RESTful API** built with **Node.js, Express.js, and MySQL 8.0** for managing bus transportation, trips, seat availability, and online ticket reservations.

---

## ✨ Key Features

- 🔐 **Authentication & Authorization:** Secure user registration/login using `bcrypt` password hashing and `JWT` with role-based access control (`user` vs `admin`).
- 🚌 **Full CRUD Management:** Manage Cities, Bus Stations, Buses, Trips, Users, and Bookings.
- 💺 **Real-Time Seat Reservation:** Dynamic seat generation (`A1`, `A2`, ...) with automatic seat release upon booking cancellation.
- 🔄 **Atomic Booking Transactions:** Uses MySQL transactions (`START TRANSACTION`, `SELECT ... FOR UPDATE`, `COMMIT/ROLLBACK`) and a `UNIQUE (trip_id, seat_number)` constraint to **prevent duplicate seat bookings**.
- 🔍 **Search, Filter, Sort & Pagination:** Reusable middleware for paginating Users, Trips, and Bookings, plus filtering trips by route, date, status, and price range.
- 🛡️ **Backend Security:** Protected with `Helmet`, `CORS`, `express-rate-limit`, parameterized SQL queries, input validation, and centralized error handling.

---

## 🛠️ Technologies Used

| Technology | Purpose |
| :--- | :--- |
| **Node.js** | JavaScript runtime environment |
| **Express.js** | Backend web framework |
| **MySQL 8.0** | Relational database management system |
| **mysql2** | MySQL database connection |
| **bcrypt** | Password hashing |
| **JSON Web Token (JWT)** | Authentication |
| **dotenv** | Environment variables |
| **Helmet** | HTTP security headers |
| **CORS** | Cross-Origin Resource Sharing |
| **express-rate-limit** | Request rate limiting |
| **Postman** | API testing |
| **MySQL Workbench** | Database management |
| **Git / GitLab** | Version control |

---

## 🏗️ Project Architecture

The project follows a modular **MVC-style architecture**:

```text
BusBooking_MySQL/
├── src/
│   ├── config/        # Database connection & configuration
│   ├── controllers/   # HTTP request & response handlers
│   ├── middleware/    # Auth, role authorization, validation & error handling
│   ├── routes/        # API endpoint definitions
│   ├── services/      # Business logic & database queries
│   ├── utils/         # Reusable helper functions (pagination, AppError)
│   └── server.js      # Express app entry point
├── .env.example
├── .gitignore
└── package.json
```

---

## 🗄️ Database Schema & ERD (7 Tables)

```mermaid
erDiagram
    USERS ||--o{ BOOKINGS : makes
    CITIES ||--o{ BUS_STATIONS : contains
    BUS_STATIONS ||--o{ TRIPS : departs_from
    BUS_STATIONS ||--o{ TRIPS : arrives_at
    BUSES ||--o{ TRIPS : operates
    TRIPS ||--o{ BOOKINGS : has
    BOOKINGS ||--o{ BOOKING_SEATS : reserves
    TRIPS ||--o{ BOOKING_SEATS : tracks

    USERS {
        int user_id PK
        string user_name
        string phone_number
        string email
        string role
        string password
    }
    CITIES {
        int city_id PK
        string city_name
        datetime created_at
    }
    BUS_STATIONS {
        int station_id PK
        int city_id FK
        string station_name
        string address
        datetime created_at
    }
    BUSES {
        int bus_id PK
        string bus_number
        string bus_type
        int total_seats
        string status
        datetime created_at
    }
    TRIPS {
        int trip_id PK
        int bus_id FK
        int departure_station_id FK
        int arrival_station_id FK
        datetime departure_time
        datetime arrival_time
        decimal price
        string status
        datetime created_at
    }
    BOOKINGS {
        int booking_id PK
        int user_id FK
        int trip_id FK
        datetime booking_date
        decimal total_amount
        string status
    }
    BOOKING_SEATS {
        int booking_seat_id PK
        int booking_id FK
        int trip_id FK
        string seat_number
    }
```

- **InnoDB & Integrity:** Foreign-key constraints use `ON DELETE RESTRICT` to prevent deleting referenced records.
- **Double-Booking Protection:** `UNIQUE (trip_id, seat_number)` on `booking_seats` plus `SELECT ... FOR UPDATE` inside a MySQL transaction.

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js** (v18+ recommended)
- **MySQL 8.0**
- **Postman** (for API testing)

### 2. Installation
```bash
git clone [https://gitlab.com/Legent/BusBooking_MySQL.git](https://gitlab.com/Legent/BusBooking_MySQL.git)
cd BusBooking_MySQL
npm install
```

### 3. Environment Variables
Create a `.env` file in the project root (based on `.env.example`):

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=bus_booking_db
JWT_SECRET=your_super_secret_key
JWT_EXPIRES_IN=1d
```

### 4. Database Setup
1. Open **MySQL Workbench** and create the database `bus_booking_db`.
2. Import and run your SQL schema script to create all 7 tables and constraints.

### 5. Run the Server
```bash
npm run dev
# or
npm start
```

---

## 📡 API Endpoints Overview

| Module | Method | Endpoint | Access | Notes / Query Params |
| :--- | :---: | :--- | :---: | :--- |
| **Auth** | `POST` | `/api/auth/register` | Public | Default role: `user` |
| **Auth** | `POST` | `/api/auth/login` | Public | Returns JWT & safe user info |
| **Users** | `GET` | `/api/users` | Admin | `page`, `limit`, `search`, `sortBy`, `sortOrder` |
| **Cities** | `GET/POST/PUT/DELETE` | `/api/cities` | Public / Admin | Full CRUD |
| **Stations** | `GET/POST/PUT/DELETE` | `/api/stations` | Public / Admin | Includes city info |
| **Buses** | `GET/POST/PUT/DELETE` | `/api/buses` | Admin | `total_seats > 0` |
| **Trips** | `GET` | `/api/trips` | Public | `Scheduled` & future UTC departure; filter by route, date, status, `minPrice`, `maxPrice` |
| **Trips** | `GET` | `/api/trips/admin` | Admin | All trips (scheduled, completed, cancelled, past) |
| **Trips** | `POST/PUT/DELETE` | `/api/trips` | Admin | Validates active bus, distinct stations, `arrival_time > departure_time`, `price > 0` |
| **Bookings** | `GET` | `/api/bookings` | Admin | Planned filters: `status`, `fromDate`, `toDate` (`booking_date`) |
| **Bookings** | `POST` | `/api/bookings` | User | Atomic transaction + seat reservation |
| **Bookings** | `GET` | `/api/trips/:id/seats` | Public / User | Returns available & reserved seats (`A1`, `A2`, ...) |

---

## ⚠️ Error Handling & HTTP Status Codes

Centralized via `AppError` and error middleware (no sensitive internal stack traces exposed):

| Status | Meaning |
| :---: | :--- |
| `200` | Successful request |
| `201` | Resource created |
| `400` | Invalid request / validation failure |
| `401` | Authentication required or invalid/expired JWT |
| `403` | Permission denied (insufficient role) |
| `404` | Resource not found |
| `409` | Conflict (duplicate record or seat already reserved) |
| `500` | Internal server error |

---

## 🧪 API Testing

Tested in **Postman** across:
- Successful `GET`, `POST`, `PUT`, `DELETE` flows
- Invalid bodies, missing fields, invalid IDs, duplicate records, foreign-key conflicts
- Auth/role failures (`401`, `403`), expired JWTs
- Booking transactions, duplicate seat attempts (`409`), seat release on cancellation
- Pagination, searching, sorting, and filtering

---

## 🔮 Future Improvements

- [ ] Refresh tokens & password reset
- [ ] Swagger / OpenAPI documentation
- [ ] React frontend integration
- [ ] Seat locking, QR-code tickets, payment integration & email notifications
- [ ] Automated testing & CI/CD deployment

---

## 👤 Author

Your Name — GitLab / GitHub: [@Legent](https://gitlab.com/personal-group9371950/bus-booking-app/-/tree/4a93558dc0765085613a8c49fe665e664e650377/)
# Library Management System (MERN)

A production-style Library Management web application built with MongoDB, Express.js, React, and Node.js.

## What is included

### Existing core features
- JWT auth with access + refresh token flow
- Admin and member role-based access
- Book CRUD with cover image upload
- Member management (activate/deactivate + history)
- Issue/return workflows with overdue logic
- Member catalog, my books, history, and profile update

### New upgrades in this version
- Professional corporate UI redesign (sidebar + top navbar + card system)
- Global dark mode with persistence in `localStorage`
- Admin analytics dashboard with real charts (`recharts`)
- Fine management module with dedicated `Fine` model and APIs
- New `/fines` page with summary cards, filters, status badges, and pay action
- React icon-based navigation (`react-icons`)
- Notification system migrated to `react-hot-toast`
- 404 Not Found page

---

## Tech stack

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT + bcryptjs
- express-validator
- multer
- helmet, cors, dotenv

### Frontend
- React 18 + React Router v6
- Axios (with token refresh interceptor)
- Context API (auth + theme)
- React Hook Form
- Tailwind CSS
- recharts
- react-icons
- react-hot-toast

---

## Project structure

```
/server
  /constants
  /controllers
  /middleware
  /models
  /routes
  /uploads
  /utils
  server.js
  seed.js

/client
  /src
    /api
    /components
    /context
    /hooks
    /pages
    App.jsx
    main.jsx
```

---

## New backend additions

### Fine configuration
- `server/constants/fineConstants.js`
  - `FINE_PER_DAY = 5`
  - `DUE_DAYS = 14`

### New model
- `server/models/Fine.js`
  - Tracks penalty records with paid/unpaid status

### New routes
- `GET /api/fines` (admin)
- `GET /api/fines/summary` (admin)
- `GET /api/fines/:memberId` (admin or that member)
- `POST /api/fines/pay/:fineId` (admin)

### New analytics route
- `GET /api/admin/analytics` (admin)
  - Borrowed per month
  - Member growth per month
  - Category distribution
  - Recent activity

---

## New frontend additions

- Dark mode provider: `client/src/context/ThemeContext.jsx`
- Fines page: `client/src/pages/FinesPage.jsx`
- 404 page: `client/src/pages/NotFoundPage.jsx`
- Corporate layout enhancements: `client/src/components/Layout.jsx`
- Reusable UI components:
  - `AppButton`
  - `AppInput`
  - `AppSelect`
  - `StatusBadge`
  - `Skeleton`

---

## Environment setup

Create `server/.env` with:

```env
MONGO_URI=mongodb://127.0.0.1:27017/library_management
JWT_SECRET=your_access_secret_here
JWT_REFRESH_SECRET=your_refresh_secret_here
PORT=5000
```

---

## Install and run

From project root:

```bash
npm run install-all
npm run seed
npm run dev
```

App runs at:
- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

---

## Seed users

- Admin: `admin@library.com` / `Admin@123`
- Member: `member@library.com` / `Member@123`

---

## Notes

- Keep MongoDB running before starting the app.
- Uploaded images are stored in `server/uploads`.
- Fine records are created when overdue books are returned.

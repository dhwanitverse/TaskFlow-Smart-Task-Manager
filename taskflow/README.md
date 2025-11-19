# Tasks Dashboard (React + Vite + Tailwind)

This project is a starter frontend implementing authentication, protected routes, and a tasks dashboard with CRUD operations using React + Vite + Tailwind.

Features
- Login / Register (client-side validation)
- JWT stored in `localStorage`
- Protected routes via `ProtectedRoute`
- AuthContext for app-wide auth state
- Axios service with interceptors automatically attaching the token
- Dashboard with task list, create, edit, delete, search and filter

Getting started

### Option A: With Mock API (Recommended for Testing)

1. Install dependencies

```powershell
cd "D:/dummpy work"
npm install
```

2. Start the mock API server in one terminal

```powershell
npm run mock-server
```

3. In another terminal, start the Vite dev server

```powershell
npm run dev
```

4. Open http://localhost:5173/ and test with:
   - Email: `john@example.com` Password: `password123`
   - Or register a new account

### Option B: With Your Own Backend

1. Update `.env` with your API base URL (change from localhost:3001 to your API)

```
VITE_API_BASE_URL=https://your-api.com
```

2. Ensure your backend provides the endpoints listed in Notes section

3. Run dev server

```powershell
npm run dev
```

Project structure

- `src/context/AuthContext.jsx` - Auth provider and helpers
- `src/services/api.js` - Axios instance and interceptors
- `src/services/authService.js` - Auth API wrappers
- `src/services/taskService.js` - Task API wrappers
- `src/routes/ProtectedRoute.jsx` - Route guard that redirects to login
- `src/pages` - Login, Register, Dashboard, NotFound
- `src/components` - Navbar, TaskCard, TaskForm

Notes
- **Mock API (`db.json`)**: Includes 2 seed users and 4 sample tasks for testing
  - Test user 1: john@example.com / password123
  - Test user 2: jane@example.com / password456
  
- **Real API endpoints expected** (if using your own backend):
  - POST `/auth/login` -> { token }
  - POST `/auth/signup` -> { token }
  - GET `/auth/profile` -> user object
  - GET `/tasks` -> list of tasks
  - POST `/tasks` -> create task
  - PUT `/tasks/:id` -> update task
  - DELETE `/tasks/:id` -> delete task

Error handling and UX
- Forms show client-side validation
- API errors display simple messages
- Axios interceptor will redirect to `/login` on 401

Next steps / Improvements
- Add paginated tasks
- Add optimistic UI updates
- Add better loading skeletons and toasts
- Add unit/integration tests

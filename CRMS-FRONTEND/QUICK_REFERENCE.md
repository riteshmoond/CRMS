# CRMS Frontend - Quick Reference Guide

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## 📂 File Organization (Backend Architecture Pattern के अनुसार)

| Folder | Purpose | Backend Equivalent |
|--------|---------|-------------------|
| `config/` | Application configuration | `/src/config/` |
| `services/admin/` | API calls to backend | `/src/controller/admin/` |
| `utils/common/` | Shared utilities | `/src/utils/common/` |
| `context/` | State management | Request context |
| `middleware/` | Route protection | `/src/middleware/` |
| `hooks/` | Custom React hooks | - |
| `components/` | React components | - |
| `pages/` | Page components | - |

## 🔐 Authentication Pattern

### Login Flow
```javascript
// 1. User submits credentials
const response = await AuthService.signIn(email, password);

// 2. Token stored automatically
// 3. Admin info stored in AuthContext
// 4. User redirected to /admin
```

### Using Auth in Components
```javascript
import { useAuth } from '../hooks/useAuth';

function MyComponent() {
  const { token, admin, isAuthenticated } = useAuth();
  // Use these in your component
}
```

### Logout Flow
```javascript
const { logout, token } = useAuth();
const response = await AuthService.signout(token);
logout(); // Clear context
```

## 🎯 API Service Usage

### Auth Service
```javascript
import { AuthService } from '../services/admin';

// Sign in
const response = await AuthService.signIn(email, password);
if (response.success) {
  // Handle success
} else {
  // Handle error
}

// Sign out
const response = await AuthService.signout(token);
```

### User Service
```javascript
import { UserService } from '../services/admin';

// Get all users
const response = await UserService.getUsers(token);
const users = response.data; // Array of users

// Create user
const response = await UserService.createUser(token, {
  name: 'John',
  email: 'john@example.com',
  password: 'password123'
});

// Block/Unblock user
const response = await UserService.toggleBlockUser(token, userId);

// Update password
const response = await UserService.updateUserPassword(token, userId, {
  oldPassword: 'old123',
  newPassword: 'new123'
});
```

## 📡 API Response Format

All responses follow this format (Backend pattern):
```javascript
{
  success: true,        // true or false
  message: "...",       // Status message
  data: {},             // Response data
  error: {}             // Error details if any
}
```

## 🛡️ Protected Routes

```javascript
// Routes are automatically protected
// Login required to access /admin
// ProtectedRoute component handles redirection
```

## 🌍 Environment Variables

Create `.env` file:
```env
VITE_API_BASE_URL=http://localhost:3000
VITE_JWT_KEY=adminToken
VITE_APP_NAME=CRMS Admin Dashboard
```

## 📦 Main Dependencies

- `react` - UI library
- `react-router-dom` - Routing
- `axios` - HTTP client
- `react-dom` - DOM rendering

## 🎨 Component Structure

### Login Component
```
pages/login.jsx
├── Form inputs (email, password)
├── AuthService.signIn() call
├── Error handling
└── Redirect on success
```

### Admin Page
```
pages/admin.jsx
├── AdminSidebar
├── Dynamic content based on tab
├── useAuth hook
└── Logout handler
```

### User Management
```
components/UserManagement.jsx
├── Fetch users with UserService
├── Create user form
├── Block/Unblock users
├── Error/Loading states
└── Table display
```

## 🔄 Data Flow

```
User Input
   ↓
Component (Login/UserMgmt)
   ↓
Service (AuthService/UserService)
   ↓
Backend API
   ↓
Response (success/data/error)
   ↓
Component State Update
   ↓
UI Rendered
```

## ⚠️ Error Handling

Errors are handled in a standardized way:

```javascript
const response = await SomeService.call();

if (response.success) {
  // Handle success
  console.log(response.data);
} else {
  // Handle error
  console.error(response.message);
  console.error(response.error);
}
```

## 🔗 API Endpoints Reference

| Method | Endpoint | Service Method |
|--------|----------|-----------------|
| POST | `/admin/auth/signin` | `AuthService.signIn()` |
| POST | `/admin/auth/signout` | `AuthService.signout()` |
| GET | `/admin/users` | `UserService.getUsers()` |
| POST | `/admin/users` | `UserService.createUser()` |
| PUT | `/admin/users/:id` | `UserService.toggleBlockUser()` |
| PUT | `/admin/users/:id/password` | `UserService.updateUserPassword()` |

## 💡 Best Practices

✅ Always use services for API calls  
✅ Handle both success and error cases  
✅ Use useAuth hook for authentication  
✅ Check token before API calls  
✅ Show loading states during requests  
✅ Clear errors when needed  
✅ Use ProtectedRoute for admin pages  

## 🐛 Debugging Tips

1. Check browser console for errors
2. Verify .env file is set correctly
3. Ensure backend is running on port 3000
4. Check token in localStorage
5. Verify backend responses in Network tab

## 📖 Documentation Files

- `ARCHITECTURE.md` - Detailed architecture
- `RESTRUCTURING_SUMMARY.md` - What was changed
- `QUICK_REFERENCE.md` - This file (quick reference)

---

**Aapka Frontend ab Backend के pattern के anusaar fully restructured hai! 🎉**

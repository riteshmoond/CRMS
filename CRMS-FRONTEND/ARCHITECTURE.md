# CRMS Frontend - Architecture Guide

## Project Structure

Frontend ko backend architecture ke pattern ke according restructure kiya gaya hai:

```
src/
├── config/                 # Configuration files (backend ke config pattern ke jaise)
│   ├── config.json        # JSON config file
│   └── index.js           # Config exports
│
├── services/              # API Services (backend ke controllers ke jaise)
│   └── admin/
│       ├── auth.service.js     # Admin auth APIs
│       ├── users.service.js    # User management APIs
│       └── index.js            # Services exports
│
├── utils/                 # Utility functions
│   └── common/
│       └── index.js       # Response formatting, token management, error handling
│
├── context/               # React Context (state management)
│   └── AuthContext.jsx    # Authentication context provider
│
├── middleware/            # Route guards (backend middleware pattern)
│   └── ProtectedRoute.jsx # Protected route component
│
├── hooks/                 # Custom React hooks
│   └── useAuth.js        # Auth context hook
│
├── components/            # React components
│   ├── AdminDashboard.jsx
│   ├── AdminSidebar.jsx
│   └── UserManagement.jsx
│
├── pages/                 # Page components
│   ├── login.jsx
│   └── admin.jsx
│
├── App.jsx               # Main app component
└── main.jsx              # Entry point
```

## API Pattern (Backend के अनुसार)

### Response Format
सभी API responses निम्नलिखित format में होते हैं:

```javascript
{
  success: true/false,
  message: "Message text",
  data: {},
  error: {}
}
```

### Services

#### Auth Service (`services/admin/auth.service.js`)
```javascript
// Backend route: POST /admin/auth/signin
await AuthService.signIn(email, password);

// Backend route: POST /admin/auth/signout
await AuthService.signout(token);
```

#### User Service (`services/admin/users.service.js`)
```javascript
// Backend route: GET /admin/users
await UserService.getUsers(token);

// Backend route: POST /admin/users
await UserService.createUser(token, userData);

// Backend route: PUT /admin/users/:id
await UserService.toggleBlockUser(token, userId);

// Backend route: PUT /admin/users/:id/password
await UserService.updateUserPassword(token, userId, passwordData);
```

## Authentication Flow

1. **Login करते समय:**
   - User email और password भेजता है
   - Backend JWT token return करता है
   - Token localStorage में store होता है
   - AuthContext में admin info store होता है

2. **Protected Routes:**
   - ProtectedRoute component checks करता है if token exists
   - अगर नहीं तो /login पर redirect करता है

3. **Logout करते समय:**
   - Backend को signout API call करते हैं
   - Token localStorage से delete होता है
   - AuthContext clear होता है

## Environment Variables

`.env` file create करें `.env.example` के आधार पर:

```env
VITE_API_BASE_URL=http://localhost:3000
VITE_JWT_KEY=adminToken
VITE_APP_NAME=CRMS Admin Dashboard
```

## Installation और Setup

```bash
# Dependencies install करें
npm install

# Development server चलाएं
npm run dev

# Build करें
npm run build
```

## Backend से Integration

Frontend के साथ Backend को चलाने के लिए:

1. Backend server को port 3000 पर चलाएं
2. Frontend को port 5173 पर चलाएं (Vite default)
3. CORS configuration को ensure करें backend में

## Key Features

✅ Backend API integration  
✅ JWT Token-based authentication  
✅ Protected routes  
✅ Context-based state management  
✅ Error handling (Backend pattern के अनुसार)  
✅ Response formatting (Backend pattern के अनुसार)  
✅ User management  
✅ Dashboard statistics  
✅ Admin logout functionality  

## Notes

- Sabhi API calls `services/admin` folder में हैं
- Response handling consistent है backend के साथ
- Token management `utils/common` में centralized है
- Authentication state `AuthContext` में manage होता है
- Components hooks use करते हैं instead of prop drilling

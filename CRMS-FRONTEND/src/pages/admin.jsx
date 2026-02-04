// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import '../styles/admin.css';
// import AdminSidebar from '../components/AdminSidebar';
// import AdminDashboard from '../components/AdminDashboard';
// import UserManagement from '../components/UserManagement';
// import { useAuth } from '../hooks/useAuth';
// import { AuthService } from '../services/admin';

// /**
//  * Admin Dashboard Component
//  * Uses useAuth hook for authentication state
//  * Follows backend architecture pattern
//  */
// export default function Admin() {
//   const [activeTab, setActiveTab] = useState('dashboard');
//   const [loading, setLoading] = useState(false);
//   const { logout, token } = useAuth();
//   const navigate = useNavigate();

//   // const handleLogout = async () => {
//   //   setLoading(true);
//   //   try {
//   //     const response = await AuthService.signout(token);
//   //     if (response.success) {
//   //       logout();
//   //       navigate('/login');
//   //     }
//   //   } catch (error) {
//   //     console.error('Logout error:', error);
//   //     logout();
//   //     navigate('/login');
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };

//   const handleLogout = () => {
//   logout();              // localStorage / token clear
//   navigate('/login');    // login page pe redirect
// };

//   const renderContent = () => {
//     switch (activeTab) {
//       case 'dashboard':
//         return <AdminDashboard />;
//       case 'users':
//         return <UserManagement />;
//       case 'reports':
//         return <div className="content-area"><h2>Reports</h2><p>Reports coming soon...</p></div>;
//       case 'settings':
//         return <div className="content-area"><h2>Settings</h2><p>Settings coming soon...</p></div>;
//       default:
//         return <AdminDashboard />;
//     }
//   };

//   return (
//     <div className="admin-container">
//       <AdminSidebar 
//         activeTab={activeTab} 
//         setActiveTab={setActiveTab}
//         onLogout={handleLogout}
//         loading={loading}
//       />
//       <div className="admin-content">
//         {renderContent()}
//       </div>
//     </div>
//   );
// }



import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/admin.css';
import AdminSidebar from '../components/AdminSidebar';
import AdminDashboard from '../components/AdminDashboard';
import UserManagement from '../components/UserManagement';
import { useAuth } from '../hooks/useAuth';

export default function Admin() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();              // token clear
    navigate('/login');    // redirect
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <AdminDashboard />;
      case 'users':
        return <UserManagement />;
      case 'reports':
        return <div className="content-area"><h2>Reports</h2></div>;
      case 'settings':
        return <div className="content-area"><h2>Settings</h2></div>;
      default:
        return <AdminDashboard />;
    }
  };

  return (
    <div className="admin-container">
      <AdminSidebar 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLogout={handleLogout}
      />
      <div className="admin-content">
        {renderContent()}
      </div>
    </div>
  );
}

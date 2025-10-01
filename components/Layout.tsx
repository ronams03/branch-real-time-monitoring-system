import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import Dashboard from './Dashboard';
import ActivityLog from './ActivityLog';
import Payroll from './Payroll';
import AdminSettings from './AdminSettings';
import ManageClients from './ManageClients';
import ManageStaff from './ManageStaff';
import { useAuth } from '../context/AppContext';

const Layout: React.FC = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [activeView, setActiveView] = useState('dashboard');
  const { userPermissions } = useAuth();

  const toggleSidebar = () => {
    setSidebarOpen(!isSidebarOpen);
  };

  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return userPermissions?.viewDashboard ? <Dashboard setActiveView={setActiveView} /> : <AccessDenied />;
      case 'activity-log':
        return userPermissions?.viewActivityLog ? <ActivityLog /> : <AccessDenied />;
      case 'payroll':
        return userPermissions?.managePayroll ? <Payroll /> : <AccessDenied />;
      case 'manage-clients':
        return userPermissions?.manageClients ? <ManageClients /> : <AccessDenied />;
      case 'manage-staff':
        return userPermissions?.manageStaff ? <ManageStaff /> : <AccessDenied />;
      case 'settings':
        return userPermissions?.manageSettings ? <AdminSettings /> : <AccessDenied />;
      default:
        return <Dashboard setActiveView={setActiveView} />;
    }
  };
  
  const AccessDenied = () => (
    <div className="text-center p-12">
      <h1 className="text-2xl font-bold text-red-600">Access Denied</h1>
      <p className="text-slate-600 dark:text-slate-400">You do not have permission to view this page.</p>
    </div>
  );

  return (
    <div className="flex h-screen bg-slate-100 dark:bg-slate-900">
      <Sidebar 
        isSidebarOpen={isSidebarOpen} 
        activeView={activeView} 
        setActiveView={setActiveView} 
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          isSidebarOpen={isSidebarOpen} 
          toggleSidebar={toggleSidebar} 
        />
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-6">
          {renderActiveView()}
        </main>
      </div>
    </div>
  );
};

export default Layout;
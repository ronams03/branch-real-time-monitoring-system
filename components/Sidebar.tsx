import React, { useState } from 'react';
import { useAuth } from '../context/AppContext';
import DashboardIcon from './icons/DashboardIcon';
import ActivityLogIcon from './icons/ActivityLogIcon';
import PayrollIcon from './icons/PayrollIcon';
import SettingsIcon from './icons/SettingsIcon';
import UsersIcon from './icons/UsersIcon';
import StaffIcon from './icons/StaffIcon';
import ClientsIcon from './icons/ClientsIcon';
import ChevronDownIcon from './icons/ChevronDownIcon';

interface SidebarProps {
  activeView: string;
  setActiveView: (view: string) => void;
  isSidebarOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView, isSidebarOpen }) => {
  const { user, userPermissions } = useAuth();
  const [isUserMenuOpen, setUserMenuOpen] = useState(true);

  if (!user || !userPermissions) return null;

  const handleNavClick = (view: string) => {
    setActiveView(view);
  };

  const toggleUserMenu = () => {
    setUserMenuOpen(prev => !prev);
  }

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: DashboardIcon, permission: userPermissions.viewDashboard },
    { id: 'activity-log', label: 'Activity Log', icon: ActivityLogIcon, permission: userPermissions.viewActivityLog },
    { id: 'payroll', label: 'Payroll', icon: PayrollIcon, permission: userPermissions.managePayroll },
  ];
  
  const userManagementItems = {
      id: 'user-management',
      label: 'User Management',
      icon: UsersIcon,
      permission: userPermissions.manageClients || userPermissions.manageStaff,
      children: [
          { id: 'manage-clients', label: 'Clients', icon: ClientsIcon, permission: userPermissions.manageClients },
          { id: 'manage-staff', label: 'Staff', icon: StaffIcon, permission: userPermissions.manageStaff },
      ]
  };

  const settingsItem = { id: 'settings', label: 'Settings', icon: SettingsIcon, permission: userPermissions.manageSettings };


  return (
    <div className={`bg-slate-800 text-white flex flex-col transition-all duration-300 ${isSidebarOpen ? 'w-64' : 'w-20'}`}>
      <div className="h-16 flex items-center justify-center text-2xl font-bold border-b border-slate-700 flex-shrink-0">
        {isSidebarOpen ? 'BranchSync' : 'BS'}
      </div>
      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        {navItems.map((item) =>
          item.permission ? (
            <NavItem key={item.id} item={item} activeView={activeView} isSidebarOpen={isSidebarOpen} onClick={() => handleNavClick(item.id)} />
          ) : null
        )}

        {userManagementItems.permission && (
            <div>
                <button
                    onClick={toggleUserMenu}
                    className={`w-full flex items-center justify-between px-4 py-2 rounded-lg transition-colors duration-200 text-slate-300 hover:bg-slate-700 hover:text-white`}
                >
                    <div className="flex items-center">
                        <userManagementItems.icon className="w-5 h-5" />
                        {isSidebarOpen && <span className="ml-3">{userManagementItems.label}</span>}
                    </div>
                    {isSidebarOpen && <ChevronDownIcon className={`w-5 h-5 transition-transform ${isUserMenuOpen ? 'rotate-180' : ''}`} />}
                </button>
                {isUserMenuOpen && isSidebarOpen && (
                    <div className="mt-2 space-y-2 pl-8">
                        {userManagementItems.children.map(child => child.permission && (
                             <NavItem key={child.id} item={child} activeView={activeView} isSidebarOpen={isSidebarOpen} onClick={() => handleNavClick(child.id)} />
                        ))}
                    </div>
                )}
            </div>
        )}

        {settingsItem.permission && (
            <NavItem item={settingsItem} activeView={activeView} isSidebarOpen={isSidebarOpen} onClick={() => handleNavClick(settingsItem.id)} />
        )}
      </nav>
    </div>
  );
};

const NavItem = ({ item, activeView, isSidebarOpen, onClick }: any) => (
    <button
        onClick={onClick}
        title={isSidebarOpen ? '' : item.label}
        className={`w-full flex items-center px-4 py-2 rounded-lg transition-colors duration-200 ${
        activeView === item.id
            ? 'bg-blue-600 text-white'
            : 'text-slate-300 hover:bg-slate-700 hover:text-white'
        } ${isSidebarOpen ? '' : 'justify-center'}`}
    >
        <item.icon className="w-5 h-5" />
        {isSidebarOpen && <span className="ml-3">{item.label}</span>}
    </button>
);


export default Sidebar;
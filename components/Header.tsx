import React from 'react';
import { useAuth } from '../context/AppContext';
import MenuIcon from './icons/MenuIcon';

interface HeaderProps {
  toggleSidebar: () => void;
  isSidebarOpen: boolean;
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar }) => {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <header className="h-16 bg-white dark:bg-slate-900 flex items-center justify-between px-6">
      <div>
        <button onClick={toggleSidebar} className="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white focus:outline-none">
          <MenuIcon className="w-6 h-6" />
        </button>
      </div>
      <div className="flex items-center">
        <div className="text-right mr-4">
          <p className="font-semibold text-slate-800 dark:text-white">{user.name}</p>
          <p className="text-sm text-slate-500 dark:text-slate-400">{user.role} - {user.branch}</p>
        </div>
        <img
          className="w-10 h-10 rounded-full"
          src={user.avatarUrl}
          alt={user.name}
        />
        <button
          onClick={logout}
          className="ml-6 px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
        >
          Logout
        </button>
      </div>
    </header>
  );
};

export default Header;
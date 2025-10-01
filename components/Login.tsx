import React from 'react';
import { useAuth } from '../context/AppContext';
import { MOCK_USERS } from '../constants';
import { UserRole } from '../types';

const Login: React.FC = () => {
  const { login } = useAuth();

  const handleLogin = (role: UserRole) => {
    switch (role) {
      case UserRole.ADMIN:
        login(MOCK_USERS.admin);
        break;
      case UserRole.STAFF:
        login(MOCK_USERS.staff);
        break;
      case UserRole.CLIENT:
        login(MOCK_USERS.client);
        break;
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-xl dark:bg-gray-800">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white">BranchSync</h1>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Activity Monitoring System</p>
        </div>
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-center text-gray-700 dark:text-gray-300">Select a role to log in</h2>
          <button
            onClick={() => handleLogin(UserRole.ADMIN)}
            className="w-full px-4 py-3 font-semibold text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-300"
          >
            Login as Admin
          </button>
          <button
            onClick={() => handleLogin(UserRole.STAFF)}
            className="w-full px-4 py-3 font-semibold text-white bg-green-600 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors duration-300"
          >
            Login as Staff
          </button>
          <button
            onClick={() => handleLogin(UserRole.CLIENT)}
            className="w-full px-4 py-3 font-semibold text-white bg-purple-600 rounded-md hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition-colors duration-300"
          >
            Login as Client
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;

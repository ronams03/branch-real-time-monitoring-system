import React from 'react';
import { useAuth } from '../context/AppContext';
import { UserRole, PermissionKey } from '../types';
import { PERMISSION_DESCRIPTIONS } from '../constants';

const AdminSettings: React.FC = () => {
  const { permissions, updatePermission } = useAuth();

  if (!permissions) return null;

  return (
    <div className="container mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">Admin Settings</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8">Manage function access for different user roles. Client permissions are fixed.</p>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
              <tr>
                <th scope="col" className="px-6 py-3 w-1/3">Function</th>
                <th scope="col" className="px-6 py-3 text-center">Admin Access</th>
                <th scope="col" className="px-6 py-3 text-center">Staff Access</th>
              </tr>
            </thead>
            <tbody>
              {PERMISSION_DESCRIPTIONS.map(({ key, label, description }) => (
                <tr key={key} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700">
                  <td className="px-6 py-4">
                    <p className="font-medium text-gray-900 dark:text-white">{label}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{description}</p>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <Checkbox
                      checked={permissions[UserRole.ADMIN]?.[key as PermissionKey] || false}
                      onChange={(e) => updatePermission(UserRole.ADMIN, key as PermissionKey, e.target.checked)}
                    />
                  </td>
                  <td className="px-6 py-4 text-center">
                    <Checkbox
                      checked={permissions[UserRole.STAFF]?.[key as PermissionKey] || false}
                      onChange={(e) => updatePermission(UserRole.STAFF, key as PermissionKey, e.target.checked)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Checkbox: React.FC<CheckboxProps> = ({ checked, onChange }) => (
  <label className="inline-flex items-center cursor-pointer">
    <input
      type="checkbox"
      className="sr-only peer"
      checked={checked}
      onChange={onChange}
    />
    <div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
  </label>
);

export default AdminSettings;

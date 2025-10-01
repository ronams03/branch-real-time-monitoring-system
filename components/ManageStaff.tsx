import React, { useState, FormEvent } from 'react';
import { useAuth } from '../context/AppContext';
import { StaffMember } from '../types';

const ManageStaff: React.FC = () => {
    const { staff, branches, addStaff, updateStaff, deleteStaff } = useAuth();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentStaff, setCurrentStaff] = useState<Partial<StaffMember> | null>(null);

    const openModal = (staffMember: Partial<StaffMember> | null = null) => {
        setCurrentStaff(staffMember);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setCurrentStaff(null);
        setIsModalOpen(false);
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        const { name, branchId, role, hourlyRate } = currentStaff || {};
        if (!name || !branchId || !role || hourlyRate === undefined) return;
        
        if (currentStaff?.id) {
            updateStaff(currentStaff as StaffMember);
        } else {
            addStaff(currentStaff as Omit<StaffMember, 'id'>);
        }
        closeModal();
    };

    const handleDelete = (staffId: string) => {
        if(window.confirm('Are you sure you want to delete this staff member?')) {
            deleteStaff(staffId);
        }
    }

    return (
        <div className="container mx-auto">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Manage Staff</h1>
                <button onClick={() => openModal({})} className="px-4 py-2 font-semibold text-white bg-blue-600 rounded-md hover:bg-blue-700">
                    Add Staff
                </button>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
                <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                        <tr>
                            <th className="px-6 py-3">Name</th>
                            <th className="px-6 py-3">Branch</th>
                            <th className="px-6 py-3">Role</th>
                            <th className="px-6 py-3 text-right">Hourly Rate</th>
                            <th className="px-6 py-3 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {staff.map(staffMember => (
                            <tr key={staffMember.id} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700">
                                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{staffMember.name}</td>
                                <td className="px-6 py-4">{branches.find(b => b.id === staffMember.branchId)?.name}</td>
                                <td className="px-6 py-4">{staffMember.role}</td>
                                <td className="px-6 py-4 text-right">${staffMember.hourlyRate.toFixed(2)}</td>
                                <td className="px-6 py-4 text-right space-x-2">
                                    <button onClick={() => openModal(staffMember)} className="font-medium text-blue-600 dark:text-blue-500 hover:underline">Edit</button>
                                    <button onClick={() => handleDelete(staffMember.id)} className="font-medium text-red-600 dark:text-red-500 hover:underline">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {isModalOpen && currentStaff && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                    <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-2xl w-full max-w-md">
                        <h2 className="text-2xl font-bold mb-4">{currentStaff.id ? 'Edit Staff' : 'Add Staff'}</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium">Name</label>
                                <input type="text" value={currentStaff.name || ''} onChange={e => setCurrentStaff({...currentStaff, name: e.target.value})} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium">Branch</label>
                                <select value={currentStaff.branchId || ''} onChange={e => setCurrentStaff({...currentStaff, branchId: e.target.value})} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm" required>
                                    <option value="" disabled>Select a branch</option>
                                    {branches.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium">Role</label>
                                <input type="text" value={currentStaff.role || ''} onChange={e => setCurrentStaff({...currentStaff, role: e.target.value})} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium">Hourly Rate</label>
                                <input type="number" step="0.01" value={currentStaff.hourlyRate || ''} onChange={e => setCurrentStaff({...currentStaff, hourlyRate: parseFloat(e.target.value)})} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm" required />
                            </div>
                            <div className="flex justify-end space-x-4 pt-4">
                                <button type="button" onClick={closeModal} className="px-4 py-2 bg-gray-200 dark:bg-gray-600 rounded-md">Cancel</button>
                                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md">Save</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageStaff;

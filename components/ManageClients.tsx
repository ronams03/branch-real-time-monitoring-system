import React, { useState, FormEvent } from 'react';
import { useAuth } from '../context/AppContext';
import { Client } from '../types';

const ManageClients: React.FC = () => {
    const { clients, branches, addClient, updateClient, deleteClient } = useAuth();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentClient, setCurrentClient] = useState<Partial<Client> | null>(null);

    const openModal = (client: Partial<Client> | null = null) => {
        setCurrentClient(client);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setCurrentClient(null);
        setIsModalOpen(false);
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!currentClient || !currentClient.name || !currentClient.branchId || !currentClient.contact) return;
        
        if (currentClient.id) {
            updateClient(currentClient as Client);
        } else {
            addClient(currentClient as Omit<Client, 'id'>);
        }
        closeModal();
    };
    
    const handleDelete = (clientId: string) => {
        if(window.confirm('Are you sure you want to delete this client?')) {
            deleteClient(clientId);
        }
    }

    return (
        <div className="container mx-auto">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Manage Clients</h1>
                <button onClick={() => openModal({})} className="px-4 py-2 font-semibold text-white bg-blue-600 rounded-md hover:bg-blue-700">
                    Add Client
                </button>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
                <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                     <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                        <tr>
                            <th className="px-6 py-3">Name</th>
                            <th className="px-6 py-3">Branch</th>
                            <th className="px-6 py-3">Contact</th>
                            <th className="px-6 py-3 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {clients.map(client => (
                            <tr key={client.id} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700">
                                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{client.name}</td>
                                <td className="px-6 py-4">{branches.find(b => b.id === client.branchId)?.name}</td>
                                <td className="px-6 py-4">{client.contact}</td>
                                <td className="px-6 py-4 text-right space-x-2">
                                    <button onClick={() => openModal(client)} className="font-medium text-blue-600 dark:text-blue-500 hover:underline">Edit</button>
                                    <button onClick={() => handleDelete(client.id)} className="font-medium text-red-600 dark:text-red-500 hover:underline">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {isModalOpen && currentClient && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                    <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-2xl w-full max-w-md">
                        <h2 className="text-2xl font-bold mb-4">{currentClient.id ? 'Edit Client' : 'Add Client'}</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
                                <input type="text" value={currentClient.name || ''} onChange={e => setCurrentClient({...currentClient, name: e.target.value})} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium">Branch</label>
                                <select value={currentClient.branchId || ''} onChange={e => setCurrentClient({...currentClient, branchId: e.target.value})} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm" required>
                                    <option value="" disabled>Select a branch</option>
                                    {branches.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
                                </select>
                            </div>
                             <div>
                                <label className="block text-sm font-medium">Contact</label>
                                <input type="text" value={currentClient.contact || ''} onChange={e => setCurrentClient({...currentClient, contact: e.target.value})} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm" required />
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

export default ManageClients;

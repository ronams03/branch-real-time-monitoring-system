import React from 'react';
import { useAuth } from '../context/AppContext';

const ActivityLog: React.FC = () => {
    const { activities } = useAuth();

    return (
        <div className="container mx-auto">
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">Activity Log</h1>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                            <tr>
                                <th scope="col" className="px-6 py-3">Timestamp</th>
                                <th scope="col" className="px-6 py-3">Branch</th>
                                <th scope="col" className="px-6 py-3">Staff</th>
                                <th scope="col" className="px-6 py-3">Client</th>
                                <th scope="col" className="px-6 py-3">Description</th>
                                <th scope="col" className="px-6 py-3 text-right">Duration (min)</th>
                            </tr>
                        </thead>
                        <tbody>
                            {activities.map(activity => (
                                <tr key={activity.id} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                                    <td className="px-6 py-4">{new Date(activity.timestamp).toLocaleString()}</td>
                                    <td className="px-6 py-4">{activity.branch}</td>
                                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap">{activity.staffName}</td>
                                    <td className="px-6 py-4">{activity.clientName || 'N/A'}</td>
                                    <td className="px-6 py-4 max-w-sm truncate">{activity.description}</td>
                                    <td className="px-6 py-4 text-right">{activity.durationMinutes}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ActivityLog;

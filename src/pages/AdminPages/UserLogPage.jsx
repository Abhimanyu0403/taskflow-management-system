/**
 * User Log Page Component
 * 
 * Displays user login/logout logs with all required information:
 * - Login time
 * - Logout time
 * - JWT token name (truncated)
 * - User name
 * - Role
 * - IP address
 * 
 * Features:
 * - Display all user logs in a table format
 * - DELETE functionality for individual logs
 * - Responsive design
 * - Real-time data from localStorage
 * 
 * @author Senior Full-Stack Engineer
 * @version 1.0.0
 */

import React, { useState, useEffect } from 'react';
import { FaTrash, FaEye, FaUser, FaClock, FaNetworkWired, FaShieldAlt, FaSignInAlt, FaSignOutAlt } from 'react-icons/fa';
import { getUserLogs, deleteUserLog } from '../../utils/userLogs';

const UserLogPage = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * Load user logs from localStorage
   */
  useEffect(() => {
    const loadLogs = () => {
      try {
        const userLogs = getUserLogs();
        // Sort logs by timestamp (newest first)
        const sortedLogs = userLogs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        setLogs(sortedLogs);
        setError(null);
      } catch (err) {
        console.error('Error loading user logs:', err);
        setError('Failed to load user logs');
      } finally {
        setLoading(false);
      }
    };

    loadLogs();

    // Set up event listener for storage changes
    const handleStorageChange = (e) => {
      if (e.key === 'userLogs') {
        loadLogs();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  /**
   * Handle log deletion
   * 
   * @param {string} logId - ID of the log to delete
   */
  const handleDeleteLog = (logId) => {
    if (window.confirm('Are you sure you want to delete this log entry?')) {
      const success = deleteUserLog(logId);
      if (success) {
        // Update local state
        setLogs(prevLogs => prevLogs.filter(log => log.id !== logId));
        console.log('Log deleted successfully');
      } else {
        console.error('Failed to delete log');
        alert('Failed to delete log entry');
      }
    }
  };

  /**
   * Format date for display
   * 
   * @param {string} dateString - ISO date string
   * @returns {string} Formatted date string
   */
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      return new Date(dateString).toLocaleString();
    } catch (err) {
      return 'Invalid date';
    }
  };

  /**
   * Get appropriate icon for action type
   * 
   * @param {string} action - 'login' or 'logout'
   * @returns {React.ReactElement} Icon component
   */
  const getActionIcon = (action) => {
    return action === 'login' ? <FaSignInAlt className="text-green-500" /> : <FaSignOutAlt className="text-red-500" />;
  };

  /**
   * Get appropriate badge color for role
   * 
   * @param {string} role - User role
   * @returns {string} CSS classes
   */
  const getRoleBadgeClasses = (role) => {
    switch (role?.toLowerCase()) {
      case 'admin':
        return 'bg-red-100 text-red-800';
      case 'user':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <FaEye className="h-5 w-5 text-red-400" />
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-red-800">Error</h3>
            <div className="mt-2 text-sm text-red-700">
              <p>{error}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white shadow-lg rounded-lg">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <FaEye className="h-6 w-6 text-blue-500 mr-3" />
            <h1 className="text-2xl font-bold text-gray-900">User Logs</h1>
          </div>
          <div className="text-sm text-gray-500">
            Total Logs: {logs.length}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="overflow-x-auto">
        {logs.length === 0 ? (
          <div className="text-center py-12">
            <FaEye className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No logs found</h3>
            <p className="mt-1 text-sm text-gray-500">
              User login/logout logs will appear here once users start logging in.
            </p>
          </div>
        ) : (
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <div className="flex items-center">
                    <FaUser className="mr-2" />
                    User Info
                  </div>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <div className="flex items-center">
                    <FaClock className="mr-2" />
                    Login Time
                  </div>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <div className="flex items-center">
                    <FaClock className="mr-2" />
                    Logout Time
                  </div>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <div className="flex items-center">
                    <FaShieldAlt className="mr-2" />
                    JWT Token
                  </div>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <div className="flex items-center">
                    <FaNetworkWired className="mr-2" />
                    IP Address
                  </div>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Action
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Admin
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-gray-50">
                  {/* User Info */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                          <FaUser className="h-5 w-5 text-blue-600" />
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {log.userName}
                        </div>
                        <div className="text-sm text-gray-500">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getRoleBadgeClasses(log.role)}`}>
                            {log.role}
                          </span>
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Login Time */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatDate(log.loginTime)}
                  </td>

                  {/* Logout Time */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatDate(log.logoutTime)}
                  </td>

                  {/* JWT Token */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <FaShieldAlt className="h-4 w-4 text-gray-400 mr-2" />
                      <span className="text-sm text-gray-900 font-mono">
                        {log.jwtTokenName}
                      </span>
                    </div>
                  </td>

                  {/* IP Address */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <FaNetworkWired className="h-4 w-4 text-gray-400 mr-2" />
                      <span className="text-sm text-gray-900 font-mono">
                        {log.ipAddress}
                      </span>
                    </div>
                  </td>

                  {/* Action Type */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {getActionIcon(log.action)}
                      <span className="ml-2 text-sm text-gray-900 capitalize">
                        {log.action}
                      </span>
                    </div>
                  </td>

                  {/* Admin Actions */}
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      onClick={() => handleDeleteLog(log.id)}
                      className="text-red-600 hover:text-red-900 transition-colors"
                      title="Delete log entry"
                    >
                      <FaTrash className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default UserLogPage;
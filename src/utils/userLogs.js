/**
 * User Logs Management Utility
 * 
 * Utility functions to manage user login/logout logs with localStorage
 * Implements actual logging with real IP detection and JWT tokens.
 * 
 * @author Senior Full-Stack Engineer
 * @version 1.0.0
 */

import { getIPAddressWithTimeout } from './ipDetection';

/**
 * Create a new user log entry
 * 
 * @param {Object} logData - Log data object
 * @param {string} logData.userName - User's name/email
 * @param {string} logData.role - User's role
 * @param {string} logData.jwtToken - JWT token (will be truncated)
 * @param {string} logData.action - 'login' or 'logout'
 * @param {string} logData.ipAddress - User's IP address
 * @returns {Object} Created log entry
 */
export const createUserLog = async (logData) => {
  const { userName, role, jwtToken, action, ipAddress } = logData;
  
  const logEntry = {
    id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
    userName,
    role,
    jwtTokenName: jwtToken ? `${jwtToken.substring(0, 20)}...` : 'N/A',
    action, // 'login' or 'logout'
    loginTime: action === 'login' ? new Date().toISOString() : null,
    logoutTime: action === 'logout' ? new Date().toISOString() : null,
    ipAddress: ipAddress || '127.0.0.1',
    timestamp: new Date().toISOString()
  };

  // Get existing logs
  const existingLogs = JSON.parse(localStorage.getItem('userLogs') || '[]');
  
  // Add new log entry
  existingLogs.push(logEntry);
  
  // Store back to localStorage
  localStorage.setItem('userLogs', JSON.stringify(existingLogs));
  
  return logEntry;
};

/**
 * Log user login event
 * 
 * @param {string} userName - User's name/email
 * @param {string} role - User's role
 * @param {string} jwtToken - JWT token
 * @returns {Promise<Object>} Created log entry
 */
export const logUserLogin = async (userName, role, jwtToken) => {
  try {
    const ipAddress = await getIPAddressWithTimeout(3000);
    
    return await createUserLog({
      userName,
      role,
      jwtToken,
      action: 'login',
      ipAddress
    });
  } catch (error) {
    console.error('Failed to log user login:', error);
    // Still create log with fallback IP
    return await createUserLog({
      userName,
      role,
      jwtToken,
      action: 'login',
      ipAddress: '127.0.0.1'
    });
  }
};

/**
 * Log user logout event
 * 
 * @param {string} userName - User's name/email
 * @param {string} role - User's role
 * @param {string} jwtToken - JWT token
 * @returns {Promise<Object>} Created log entry
 */
export const logUserLogout = async (userName, role, jwtToken) => {
  try {
    const ipAddress = await getIPAddressWithTimeout(3000);
    
    return await createUserLog({
      userName,
      role,
      jwtToken,
      action: 'logout',
      ipAddress
    });
  } catch (error) {
    console.error('Failed to log user logout:', error);
    // Still create log with fallback IP
    return await createUserLog({
      userName,
      role,
      jwtToken,
      action: 'logout',
      ipAddress: '127.0.0.1'
    });
  }
};

/**
 * Get all user logs
 * 
 * @returns {Array} Array of user log entries
 */
export const getUserLogs = () => {
  try {
    return JSON.parse(localStorage.getItem('userLogs') || '[]');
  } catch (error) {
    console.error('Failed to get user logs:', error);
    return [];
  }
};

/**
 * Delete a user log entry
 * 
 * @param {string} logId - ID of the log entry to delete
 * @returns {boolean} Success status
 */
export const deleteUserLog = (logId) => {
  try {
    const logs = getUserLogs();
    const filteredLogs = logs.filter(log => log.id !== logId);
    localStorage.setItem('userLogs', JSON.stringify(filteredLogs));
    return true;
  } catch (error) {
    console.error('Failed to delete user log:', error);
    return false;
  }
};

/**
 * Clear all user logs
 * 
 * @returns {boolean} Success status
 */
export const clearAllUserLogs = () => {
  try {
    localStorage.removeItem('userLogs');
    return true;
  } catch (error) {
    console.error('Failed to clear user logs:', error);
    return false;
  }
}; 
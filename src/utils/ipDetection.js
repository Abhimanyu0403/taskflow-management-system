/**
 * IP Address Detection Utility
 * 
 * Utility functions to detect the actual IP address of the user
 * using various methods including external services and local detection.
 * 
 * @author Senior Full-Stack Engineer
 * @version 1.0.0
 */

/**
 * Get the actual IP address of the user
 * Uses multiple methods to ensure reliable IP detection
 * 
 * @returns {Promise<string>} The user's IP address
 */
export const getActualIPAddress = async () => {
  try {
    // Method 1: Try to get IP from external service
    const response = await fetch('https://api.ipify.org?format=json');
    if (response.ok) {
      const data = await response.json();
      return data.ip;
    }
  } catch (error) {
    console.warn('Failed to get IP from ipify:', error);
  }

  try {
    // Method 2: Try alternative IP service
    const response = await fetch('https://api64.ipify.org?format=json');
    if (response.ok) {
      const data = await response.json();
      return data.ip;
    }
  } catch (error) {
    console.warn('Failed to get IP from alternative service:', error);
  }

  // Fallback: Return localhost for development
  return '127.0.0.1';
};

/**
 * Get IP address with timeout
 * 
 * @param {number} timeout - Timeout in milliseconds
 * @returns {Promise<string>} The user's IP address
 */
export const getIPAddressWithTimeout = async (timeout = 5000) => {
  return Promise.race([
    getActualIPAddress(),
    new Promise((resolve) => 
      setTimeout(() => resolve('127.0.0.1'), timeout)
    )
  ]);
}; 
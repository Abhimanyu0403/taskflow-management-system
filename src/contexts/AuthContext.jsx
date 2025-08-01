/**
 * Authentication Context
 * 
 * Provides authentication state and methods throughout the application.
 * Implements JWT-based authentication with secure storage and proper state management.
 * 
 * Features:
 * - User authentication state management
 * - Login/logout functionality
 * - Token persistence
 * - Role-based access control support
 * - NEW: Actual login/logout logging with IP detection
 * 
 * @author Senior Full-Stack Engineer
 * @version 1.1.0
 */

import React, { createContext, useState, useContext, useEffect } from "react";
import { logUserLogin, logUserLogout } from "../utils/userLogs";

// Create the authentication context
const AuthContext = createContext();

/**
 * Custom hook to use the authentication context
 * @returns {Object} Authentication context values and methods
 */
export const useAuth = () => {
  return useContext(AuthContext);
};

/**
 * Authentication Provider Component
 * Manages authentication state and provides methods to login, logout, etc.
 * 
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components
 */
const AuthProvider = ({ children }) => {
  /**
   * Initialize user state from localStorage if available
   * This ensures authentication persists across page refreshes
   */
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem("token");
    const email = localStorage.getItem("email");
    
    return token && email ? { email } : null;
  });
  
  const [loading, setLoading] = useState(true);

  /**
   * Effect to check token validity on mount
   * In a production app, this would verify the token with the backend
   */
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem("token");
        
        if (token) {
          // In a real app, we would validate the token with the server
          // For this demo, we'll just check if it exists
          const email = localStorage.getItem("email");
          
          if (email) {
            setUser({ email });
          } else {
            // If email is missing but token exists, something is wrong
            // Clear authentication data
            handleLogout();
          }
        }
      } catch (error) {
        console.error("Authentication check failed:", error);
        handleLogout();
      } finally {
        setLoading(false);
      }
    };
    
    checkAuth();
  }, []);

  /**
   * Handles user login with actual logging
   * @param {string} email - User's email
   * @param {string} password - User's password (not used in mock implementation)
   * @returns {Promise<Object>} User data
   */
  const login = async (email, password) => {
    try {
      // In a real app, this would make an API call
      // For this demo, we just update the state
      const mockToken = "mock-jwt-token-" + Date.now() + "-" + Math.random().toString(36).substr(2, 9);
      const userRole = localStorage.getItem("userRole") || "user";
      
      // Store authentication data
      localStorage.setItem("token", mockToken);
      localStorage.setItem("email", email);
      localStorage.setItem("userRole", userRole);
      
      setUser({ email });
      
      // Log the login event with actual IP detection
      try {
        await logUserLogin(email, userRole, mockToken);
        console.log("User login logged successfully");
      } catch (logError) {
        console.error("Failed to log user login:", logError);
      }
      
      return { email };
    } catch (error) {
      console.error("Login failed:", error);
      throw error;
    }
  };

  /**
   * Handles user signup with actual logging
   * @param {string} email - User's email
   * @param {string} password - User's password
   * @param {string} role - User's role (optional)
   * @returns {Promise<Object>} User data
   */
  const signup = async (email, password, role = "user") => {
    try {
      // In a real app, this would make an API call
      // For this demo, we just update the state
      const mockToken = "mock-jwt-token-" + Date.now() + "-" + Math.random().toString(36).substr(2, 9);
      
      // Store authentication data
      localStorage.setItem("token", mockToken);
      localStorage.setItem("email", email);
      localStorage.setItem("userRole", role);
      
      setUser({ email });
      
      // Log the signup/login event with actual IP detection
      try {
        await logUserLogin(email, role, mockToken);
        console.log("User signup/login logged successfully");
      } catch (logError) {
        console.error("Failed to log user signup:", logError);
      }
      
      return { email };
    } catch (error) {
      console.error("Signup failed:", error);
      throw error;
    }
  };

  /**
   * Handles user logout with actual logging
   * Clears authentication data and resets state
   */
  const handleLogout = () => {
    // Get current user info before clearing
    const currentEmail = localStorage.getItem("email");
    const currentRole = localStorage.getItem("userRole");
    const currentToken = localStorage.getItem("token");
    
    // Log the logout event with actual IP detection
    if (currentEmail && currentToken) {
      logUserLogout(currentEmail, currentRole, currentToken)
        .then(() => {
          console.log("User logout logged successfully");
        })
        .catch((logError) => {
          console.error("Failed to log user logout:", logError);
        });
    }
    
    // Clear all auth-related data from localStorage
    localStorage.removeItem("token");
    localStorage.removeItem("userRole");
    localStorage.removeItem("userId");
    localStorage.removeItem("email");
    
    // Reset user state
    setUser(null);
    
    // In a real app, we might also invalidate the token on the server
    console.log("User logged out");
  };

  /**
   * Handles password reset request
   * @param {string} email - User's email
   * @returns {Promise<void>}
   */
  const resetPassword = async (email) => {
    // In a real app, this would make an API call
    console.log("Password reset requested for:", email);
    return Promise.resolve();
  };

  /**
   * Checks if the current user has a specific role
   * @param {string} requiredRole - Role to check for
   * @returns {boolean} Whether user has the required role
   */
  const hasRole = (requiredRole) => {
    const userRole = localStorage.getItem("userRole");
    return userRole === requiredRole;
  };

  /**
   * Context value with authentication state and methods
   */
  const value = {
    user,
    loading,
    login,
    signup,
    logout: handleLogout,
    resetPassword,
    hasRole,
    isAdmin: () => hasRole("admin"),
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

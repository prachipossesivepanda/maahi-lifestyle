import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';

/**
 * Custom hook for authentication guards
 * Returns a function that checks authentication before performing actions
 */
export const useAuthGuard = () => {
  const { isAuthenticated, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  /**
   * Guard function that checks authentication before executing an action
   * @param {Function} action - The action to perform if authenticated
   * @param {Object} options - Options for the guard
   * @param {string} options.redirectTo - Custom redirect path (default: '/login')
   * @param {boolean} options.showMessage - Whether to show a message (default: true)
   * @returns {Function} Guarded action function
   */
  const requireAuth = (action, options = {}) => {
    const { redirectTo = '/login', showMessage = true } = options;

    return async (...args) => {
      // If still loading, wait
      if (loading) {
        console.log('⏳ Authentication check in progress...');
        return;
      }

      // If not authenticated, redirect to login
      if (!isAuthenticated) {
        console.log('🔒 Authentication required for this action');
        
        if (showMessage) {
          // You can add a toast notification here if you have a toast system
          console.log('Please login to continue');
        }

        // Navigate to login with current location as return path
        navigate(redirectTo, { 
          state: { from: location },
          replace: false 
        });
        return;
      }

      // If authenticated, execute the action
      try {
        return await action(...args);
      } catch (error) {
        console.error('❌ Error executing guarded action:', error);
        throw error;
      }
    };
  };

  /**
   * Check if user is authenticated without redirecting
   * @returns {boolean} Authentication status
   */
  const checkAuth = () => {
    if (loading) return false;
    return isAuthenticated;
  };

  /**
   * Navigate to login page with current location as return path
   */
  const redirectToLogin = () => {
    navigate('/login', { 
      state: { from: location },
      replace: false 
    });
  };

  return {
    requireAuth,
    checkAuth,
    redirectToLogin,
    isAuthenticated: !loading && isAuthenticated,
    loading
  };
};

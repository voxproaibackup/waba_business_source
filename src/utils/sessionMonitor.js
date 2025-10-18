import axios from 'axios';
import { message } from 'antd';

/**
 * Session Monitoring Utility
 *
 * Implements single session enforcement by monitoring session status
 * If user logs in from another device/browser, this will detect and force logout
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://apiconnect.voxprosolutions.com:8095/api/v1';

class SessionMonitor {
  constructor() {
    this.isMonitoring = false;
    this.intervalId = null;
    this.checkInterval = 60000; // Check every 60 seconds
    this.isWarningShown = false;
  }

  /**
   * Start monitoring the user's session
   */
  start() {
    if (this.isMonitoring) {
      console.log('Session monitor already running');
      return;
    }

    const token = localStorage.getItem('token');
    if (!token) {
      console.log('No token found - skipping session monitor');
      return;
    }

    console.log('Starting session monitor...');
    this.isMonitoring = true;

    // Check immediately on start
    this.checkSessionStatus();

    // Then check periodically
    this.intervalId = setInterval(() => {
      this.checkSessionStatus();
    }, this.checkInterval);
  }

  /**
   * Stop monitoring the session
   */
  stop() {
    console.log('Stopping session monitor...');
    this.isMonitoring = false;

    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  /**
   * Check if the session is still valid
   */
  async checkSessionStatus() {
    const token = localStorage.getItem('token');

    if (!token) {
      console.log('No token - stopping monitor');
      this.stop();
      return;
    }

    try {
      const response = await axios.get(`${API_BASE_URL}/auth/session-status`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        timeout: 10000
      });

      // Session is valid
      if (response.data.success && response.data.active) {
        console.log('Session is active:', response.data.session_info);
        this.isWarningShown = false;
      }

    } catch (error) {
      // Check if session was terminated
      if (error.response?.status === 401) {
        const errorCode = error.response.data?.error_code;
        const errorMessage = error.response.data?.message;

        if (errorCode === 'SESSION_TERMINATED' && !this.isWarningShown) {
          console.warn('Session terminated - logging out');
          this.isWarningShown = true;

          // Show notification to user
          this.handleSessionTermination(errorMessage);
        } else if (!this.isWarningShown) {
          // Generic 401 - session invalid
          console.warn('Session invalid - logging out');
          this.isWarningShown = true;
          this.handleSessionTermination('Your session has expired. Please log in again.');
        }
      } else {
        // Network error or other issue - don't log out, just log the error
        console.error('Session check failed:', error.message);
      }
    }
  }

  /**
   * Handle session termination - logout and redirect
   */
  handleSessionTermination(customMessage) {
    // Stop monitoring
    this.stop();

    // Show user-friendly notification
    const messageText = customMessage || 'You have been logged in from another device or browser. Please log in again.';

    message.warning({
      content: messageText,
      duration: 5,
      style: {
        marginTop: '20vh'
      }
    });

    // Wait a moment for user to see the message
    setTimeout(() => {
      // Clear all auth data
      localStorage.removeItem('token');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('tenant_id');
      localStorage.removeItem('user');
      localStorage.removeItem('userRole');

      // Redirect to login page
      window.location.href = '/';
    }, 2000);
  }

  /**
   * Force check session status immediately (useful after certain actions)
   */
  forceCheck() {
    console.log('Forcing session status check...');
    this.checkSessionStatus();
  }

  /**
   * Update check interval (milliseconds)
   */
  setCheckInterval(interval) {
    if (interval < 10000) {
      console.warn('Check interval too short, setting to minimum 10 seconds');
      interval = 10000;
    }

    this.checkInterval = interval;

    // Restart monitoring with new interval if already running
    if (this.isMonitoring) {
      this.stop();
      this.start();
    }
  }

  /**
   * Get current monitoring status
   */
  getStatus() {
    return {
      isMonitoring: this.isMonitoring,
      checkInterval: this.checkInterval,
      hasToken: !!localStorage.getItem('token')
    };
  }
}

// Create singleton instance
const sessionMonitor = new SessionMonitor();

// Export singleton instance
export default sessionMonitor;

// Also export class for testing
export { SessionMonitor };

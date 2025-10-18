import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const AuthGuard = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isInitialized, setIsInitialized] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      console.log('AuthGuard: Starting auth check for path:', location.pathname);

      // Allow some time for localStorage to be accessible in incognito mode
      await new Promise(resolve => setTimeout(resolve, 100));

      const token = localStorage.getItem('token');
      const role = localStorage.getItem('role');
      const userId = localStorage.getItem('userId');
      const email = localStorage.getItem('email_id');

      console.log('AuthGuard: Auth data check:', { hasToken: !!token, hasRole: !!role, hasUserId: !!userId, hasEmail: !!email });

      try {
        // If we have complete authentication data, validate token
        if (token && role && userId && email) {
          // Validate token format (basic check)
          const tokenParts = token.split('.');
          if (tokenParts.length !== 3) {
            throw new Error('Invalid token format');
          }

          // Check if token is expired (basic expiration check)
          try {
            const payload = JSON.parse(atob(tokenParts[1]));
            const currentTime = Date.now() / 1000;

            if (payload.exp && payload.exp < currentTime) {
              console.log('AuthGuard: Token expired, attempting refresh...');
              try {
                const refreshToken = localStorage.getItem('refreshToken');
                if (refreshToken) {
                  const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/refresh`, {
                    method: 'POST',
                    headers: {
                      'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ refresh_token: refreshToken })
                  });

                  if (response.ok) {
                    const data = await response.json();
                    localStorage.setItem('token', data.access_token);
                    if (data.refresh_token) {
                      localStorage.setItem('refreshToken', data.refresh_token);
                    }
                    console.log('AuthGuard: Token refreshed successfully');
                    setAuthChecked(true);
                    setIsInitialized(true);
                    return;
                  }
                }
                throw new Error('Token refresh failed');
              } catch (refreshError) {
                console.error('AuthGuard: Token refresh failed:', refreshError);

                // Clear expired session completely
                console.log('🚨 Clearing expired session completely...');
                localStorage.clear();
                sessionStorage.clear();

                // Force redirect to login using window.location
                window.location.href = '/';
                return;
              }
            }
          } catch (tokenError) {
            console.warn('Token validation warning:', tokenError);
            // Continue with auth if token format is valid but can't parse expiration
          }

          console.log('AuthGuard: Auth successful, setting initialized');
          setAuthChecked(true);
          setIsInitialized(true);
          return;
        }

        // If missing auth data and not on login page, redirect to login
        if (location.pathname !== '/') {
          console.log('AuthGuard: Missing auth data, redirecting to login');
          // Clear any partial auth data
          localStorage.clear();
          sessionStorage.clear();
          // Redirect to login
          navigate('/', { replace: true });
          return;
        }

        console.log('AuthGuard: On login page, setting initialized');
        setAuthChecked(true);
        setIsInitialized(true);
      } catch (error) {
        console.error('Authentication error:', error);
        // Clear invalid auth data
        localStorage.clear();
        sessionStorage.clear();

        // Only redirect if not already on login page
        if (location.pathname !== '/') {
          navigate('/', { replace: true });
        }

        setAuthChecked(true);
        setIsInitialized(true);
      }
    };

    checkAuth();
  }, [navigate, location.pathname]);

  // Show loading while initializing
  if (!isInitialized || !authChecked) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        backgroundColor: '#f5f5f5',
        fontFamily: 'Arial, sans-serif'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: '4px solid #f3f3f3',
            borderTop: '4px solid #25D366',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 16px'
          }}></div>
          <div style={{ color: '#666', fontSize: '14px' }}>Loading...</div>
        </div>
      </div>
    );
  }

  // Check auth status for rendering
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');
  const userId = localStorage.getItem('userId');
  const email = localStorage.getItem('email_id');

  // Don't render children if not authenticated (except on login page)
  if (!token || !role || !userId || !email) {
    // Allow login page to render without auth
    if (location.pathname === '/') {
      return children;
    }
    return null;
  }

  return children;
};

export default AuthGuard;
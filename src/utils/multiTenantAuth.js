// Multi-Tenant Authentication Utility
const API_BASE_URL = import.meta.env.VITE_API_URL;

export const MultiTenantAuth = {
  // Check if user is authenticated from panel redirect
  isAuthenticated: () => {
    const panelAuth = sessionStorage.getItem('panel_auth');
    const localToken = localStorage.getItem('token');
    
    if (panelAuth) {
      try {
        const authData = JSON.parse(panelAuth);
        // Check if auth data is not older than 1 hour
        const isValid = authData.timestamp && (Date.now() - authData.timestamp < 3600000);
        if (isValid) {
          return authData;
        }
      } catch (e) {
        sessionStorage.removeItem('panel_auth');
      }
    }
    
    // Fallback to regular token check
    return localToken ? { token: localToken } : null;
  },

  // Initialize authentication from panel redirect
  initializePanelAuth: () => {
    const panelAuth = sessionStorage.getItem('panel_auth');
    if (panelAuth) {
      try {
        const authData = JSON.parse(panelAuth);
        
        // Set localStorage items that the app expects
        localStorage.setItem('token', authData.token);
        localStorage.setItem('email_id', authData.user.email_id);
        localStorage.setItem('userId', authData.user.userId);
        localStorage.setItem('role', authData.user.role);
        localStorage.setItem('rabbitmq_id', authData.user.rabbitMQId);
        localStorage.setItem('fname', authData.user.fname);
        localStorage.setItem('lname', authData.user.lname);
        localStorage.setItem('tenant_id', authData.user.tenant_id);
        localStorage.setItem('tenant_name', authData.user.tenant_name);
        localStorage.setItem('waba_id', authData.user.waba_id || '');
        localStorage.setItem('business_id', authData.user.business_id || '');
        localStorage.setItem('permissions', JSON.stringify(authData.user.permissions || {}));
        
        console.log('Multi-tenant authentication initialized:', authData.user.tenant_name);
        return authData;
      } catch (e) {
        console.error('Failed to initialize panel auth:', e);
        sessionStorage.removeItem('panel_auth');
      }
    }
    return null;
  },

  // Get current tenant information
  getTenantInfo: () => {
    const tenantId = localStorage.getItem('tenant_id');
    const tenantName = localStorage.getItem('tenant_name');
    const wabaId = localStorage.getItem('waba_id');
    const businessId = localStorage.getItem('business_id');
    
    return {
      tenantId,
      tenantName,
      wabaId,
      businessId,
      isMultiTenant: !!tenantId
    };
  },

  // Update API calls to include tenant context
  enhanceApiCall: (config) => {
    const tenantId = localStorage.getItem('tenant_id');
    const token = localStorage.getItem('token');
    
    if (tenantId) {
      config.headers = {
        ...config.headers,
        'X-Tenant-ID': tenantId,
        'Authorization': `Bearer ${token}`
      };
    }
    
    return config;
  },

  // Check if user has specific permission
  hasPermission: (permission) => {
    try {
      const permissions = JSON.parse(localStorage.getItem('permissions') || '{}');
      return permissions[permission] === true;
    } catch (e) {
      return false;
    }
  },

  // Logout and clean up
  logout: async () => {
    const token = localStorage.getItem('token');

    if (token) {
      try {
        console.log('🔄 Calling logout API...');
        const response = await fetch(`${API_BASE_URL}/auth/logout`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (response.ok) {
          console.log('✅ Logout API call successful');
        } else {
          console.log('⚠️ Logout API returned non-200 status:', response.status);
        }
      } catch (e) {
        console.error('❌ Logout API call failed:', e);
      }
    }

    // Clear all stored data comprehensively
    console.log('🧹 Clearing all session data...');
    const itemsToClear = [
      'token', 'refreshToken', 'email_id', 'userId', 'role', 'rabbitmq_id',
      'fname', 'lname', 'tenant_id', 'tenant_name', 'tenant_code', 'permissions',
      'waba_id', 'business_id', 'tenantId', 'agent_ext', 'timeSpent', 'collapsed',
      'theme', 'savedFlow'
    ];

    itemsToClear.forEach(item => localStorage.removeItem(item));

    // Clear flow-related data
    Object.keys(localStorage).forEach(key => {
      if (key.startsWith('flow_')) {
        localStorage.removeItem(key);
      }
    });

    sessionStorage.clear();
    console.log('✅ All session data cleared');

    // Don't redirect here - let the calling component handle redirect
    return true;
  }
};

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
  MultiTenantAuth.initializePanelAuth();
});

export default MultiTenantAuth;
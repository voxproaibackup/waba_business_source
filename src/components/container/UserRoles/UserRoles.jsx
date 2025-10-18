import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { 
  Shield, 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Users, 
  Lock, 
  Unlock,
  Eye,
  EyeOff,
  Check,
  X,
  Settings
} from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

const UserRoles = () => {
  const dispatch = useDispatch();
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedRole, setSelectedRole] = useState(null);
  const [formData, setFormData] = useState({
    role_name: '',
    permissions: {}
  });

  const tenantId = localStorage.getItem('tenantId') || '1';
  const token = localStorage.getItem('token');

  const availablePermissions = {
    dashboard: { label: 'Dashboard', description: 'Access to main dashboard' },
    whatsapp: { label: 'WhatsApp Chat', description: 'Access to WhatsApp conversations' },
    contacts: { label: 'Contacts', description: 'Manage customer contacts' },
    templates: { label: 'Templates', description: 'Create and manage message templates' },
    broadcasts: { label: 'Broadcasts', description: 'Send broadcast messages' },
    media: { label: 'Media Library', description: 'Manage media files' },
    quick_replies: { label: 'Quick Replies', description: 'Manage quick reply templates' },
    flows: { label: 'WhatsApp Flows', description: 'Create and manage flows' },
    reports: { label: 'Reports', description: 'View analytics and reports' },
    settings: { label: 'Settings', description: 'Access to system settings' },
    users: { label: 'User Management', description: 'Manage team members' },
    roles: { label: 'Role Management', description: 'Manage user roles and permissions' }
  };

  const permissionCategories = {
    'Core Features': ['dashboard', 'whatsapp', 'contacts'],
    'Content Management': ['templates', 'broadcasts', 'media', 'quick_replies', 'flows'],
    'Analytics & Reports': ['reports'],
    'Administration': ['settings', 'users', 'roles']
  };

  useEffect(() => {
    fetchRoles();
  }, []);

  const fetchRoles = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/user-roles/${tenantId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setRoles(response.data.data || []);
    } catch (error) {
      console.error('Error fetching roles:', error);
      toast.error('Failed to load roles');
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async () => {
    try {
      if (!formData.role_name.trim()) {
        toast.error('Role name is required');
        return;
      }

      setLoading(true);
      const response = await axios.post('/api/user-roles', {
        ...formData,
        tenant_id: tenantId
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.data.success) {
        toast.success('Role created successfully');
        setShowAddModal(false);
        resetForm();
        fetchRoles();
      }
    } catch (error) {
      console.error('Error creating role:', error);
      toast.error('Failed to create role');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = async () => {
    try {
      if (!formData.role_name.trim()) {
        toast.error('Role name is required');
        return;
      }

      setLoading(true);
      const response = await axios.put(`/api/user-roles/${selectedRole.id}`, {
        ...formData,
        tenant_id: tenantId
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.data.success) {
        toast.success('Role updated successfully');
        setShowEditModal(false);
        setSelectedRole(null);
        resetForm();
        fetchRoles();
      }
    } catch (error) {
      console.error('Error updating role:', error);
      toast.error('Failed to update role');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this role? This action cannot be undone.')) {
      return;
    }

    try {
      setLoading(true);
      const response = await axios.delete(`/api/user-roles/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.data.success) {
        toast.success('Role deleted successfully');
        fetchRoles();
      }
    } catch (error) {
      console.error('Error deleting role:', error);
      toast.error('Failed to delete role');
    } finally {
      setLoading(false);
    }
  };

  const openEditModal = (role) => {
    setSelectedRole(role);
    setFormData({
      role_name: role.role_name,
      permissions: role.permissions || {}
    });
    setShowEditModal(true);
  };

  const resetForm = () => {
    setFormData({
      role_name: '',
      permissions: {}
    });
  };

  const handlePermissionChange = (permission, granted) => {
    setFormData(prev => ({
      ...prev,
      permissions: {
        ...prev.permissions,
        [permission]: granted
      }
    }));
  };

  const getPermissionCount = (permissions) => {
    return Object.values(permissions || {}).filter(Boolean).length;
  };

  const filteredRoles = roles.filter(role =>
    role.role_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-soft p-6 mb-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-100 rounded-xl">
                <Shield className="h-6 w-6 text-indigo-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">User Roles & Permissions</h1>
                <p className="text-gray-600">Manage user roles and access control</p>
              </div>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-medium transition-colors duration-200 flex items-center gap-2"
            >
              <Plus className="h-5 w-5" />
              Create Role
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="bg-white rounded-2xl shadow-soft p-6 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search roles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
            />
          </div>
        </div>

        {/* Roles Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {loading ? (
            Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-soft p-6 animate-pulse">
                <div className="h-6 bg-gray-200 rounded w-3/4 mb-3"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
                <div className="space-y-2">
                  <div className="h-3 bg-gray-200 rounded"></div>
                  <div className="h-3 bg-gray-200 rounded w-4/5"></div>
                </div>
              </div>
            ))
          ) : filteredRoles.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <Shield className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No Roles Found</h3>
              <p className="text-gray-600 mb-4">Create your first user role to get started</p>
              <button
                onClick={() => setShowAddModal(true)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-medium transition-colors duration-200"
              >
                Create Role
              </button>
            </div>
          ) : (
            filteredRoles.map((role) => (
              <div key={role.id} className="bg-white rounded-2xl shadow-soft p-6 hover:shadow-medium transition-shadow duration-200">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-indigo-100 rounded-lg">
                      <Shield className="h-5 w-5 text-indigo-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{role.role_name}</h3>
                      <p className="text-sm text-gray-600">
                        {getPermissionCount(role.permissions)} permissions granted
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Permissions:</span>
                    <span className="text-sm font-medium text-indigo-600">
                      {getPermissionCount(role.permissions)}/{Object.keys(availablePermissions).length}
                    </span>
                  </div>
                  
                  <div className="flex flex-wrap gap-1">
                    {Object.entries(role.permissions || {})
                      .filter(([_, granted]) => granted)
                      .slice(0, 4)
                      .map(([permission, _]) => (
                        <span
                          key={permission}
                          className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800"
                        >
                          {availablePermissions[permission]?.label || permission}
                        </span>
                      ))
                    }
                    {getPermissionCount(role.permissions) > 4 && (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                        +{getPermissionCount(role.permissions) - 4} more
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center text-sm text-gray-600">
                    <Users className="h-4 w-4 mr-1" />
                    {role.user_count || 0} users
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => openEditModal(role)}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                      title="Edit Role"
                    >
                      <Edit className="h-4 w-4 text-gray-500" />
                    </button>
                    <button
                      onClick={() => handleDelete(role.id)}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                      title="Delete Role"
                    >
                      <Trash2 className="h-4 w-4 text-error-500" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Add/Edit Modal */}
      {(showAddModal || showEditModal) && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-hard max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-xl font-bold text-gray-900">
                {showAddModal ? 'Create New Role' : 'Edit Role'}
              </h3>
            </div>
            
            <div className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Role Name *
                </label>
                <input
                  type="text"
                  value={formData.role_name}
                  onChange={(e) => setFormData({...formData, role_name: e.target.value})}
                  placeholder="Enter role name (e.g., Manager, Agent, etc.)"
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-4">
                  Permissions
                </label>
                
                <div className="space-y-6">
                  {Object.entries(permissionCategories).map(([category, permissions]) => (
                    <div key={category}>
                      <h4 className="text-sm font-medium text-gray-900 mb-3">{category}</h4>
                      <div className="space-y-2">
                        {permissions.map((permission) => {
                          const permissionData = availablePermissions[permission];
                          const isGranted = formData.permissions[permission] || false;
                          
                          return (
                            <div key={permission} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                              <div className="flex-1">
                                <div className="flex items-center gap-3">
                                  <div className="flex items-center">
                                    <button
                                      type="button"
                                      onClick={() => handlePermissionChange(permission, !isGranted)}
                                      className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors duration-200 ${
                                        isGranted
                                          ? 'bg-indigo-600 border-indigo-600 text-white'
                                          : 'border-gray-300 hover:border-indigo-400'
                                      }`}
                                    >
                                      {isGranted && <Check className="h-3 w-3" />}
                                    </button>
                                  </div>
                                  <div>
                                    <span className="text-sm font-medium text-gray-900">
                                      {permissionData.label}
                                    </span>
                                    <p className="text-xs text-gray-600">
                                      {permissionData.description}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-3 p-6 border-t border-gray-200">
              <button
                onClick={() => {
                  showAddModal ? setShowAddModal(false) : setShowEditModal(false);
                  setSelectedRole(null);
                  resetForm();
                }}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors duration-200"
              >
                Cancel
              </button>
              <button
                onClick={showAddModal ? handleAdd : handleEdit}
                disabled={loading}
                className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 disabled:opacity-50 transition-colors duration-200"
              >
                {loading ? (showAddModal ? 'Creating...' : 'Updating...') : (showAddModal ? 'Create Role' : 'Update Role')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserRoles;
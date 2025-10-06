'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { AdminLayout } from '@/components/admin/layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { 
  Plus, 
  Shield, 
  Edit, 
  Trash2, 
  Users,
  Settings,
  Eye,
  Lock
} from 'lucide-react';

interface Role {
  id: string;
  name: string;
  description: string;
  userCount: number;
  permissions: {
    [key: string]: boolean;
  };
  color: string;
  createdAt: string;
}

const mockRoles: Role[] = [
  {
    id: '1',
    name: 'Super Admin',
    description: 'Full system access with all permissions',
    userCount: 2,
    permissions: {
      'users.create': true,
      'users.read': true,
      'users.update': true,
      'users.delete': true,
      'courses.create': true,
      'courses.read': true,
      'courses.update': true,
      'courses.delete': true,
      'settings.manage': true,
      'analytics.view': true,
      'security.manage': true
    },
    color: 'bg-red-600',
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    id: '2',
    name: 'Admin',
    description: 'Administrative access with most permissions',
    userCount: 5,
    permissions: {
      'users.create': true,
      'users.read': true,
      'users.update': true,
      'users.delete': false,
      'courses.create': true,
      'courses.read': true,
      'courses.update': true,
      'courses.delete': false,
      'settings.manage': false,
      'analytics.view': true,
      'security.manage': false
    },
    color: 'bg-purple-600',
    createdAt: '2024-01-15T00:00:00Z'
  },
  {
    id: '3',
    name: 'Editor',
    description: 'Content management and editing permissions',
    userCount: 12,
    permissions: {
      'users.create': false,
      'users.read': true,
      'users.update': false,
      'users.delete': false,
      'courses.create': true,
      'courses.read': true,
      'courses.update': true,
      'courses.delete': false,
      'settings.manage': false,
      'analytics.view': false,
      'security.manage': false
    },
    color: 'bg-blue-600',
    createdAt: '2024-02-01T00:00:00Z'
  },
  {
    id: '4',
    name: 'Learner',
    description: 'Basic user access for course enrollment',
    userCount: 12828,
    permissions: {
      'users.create': false,
      'users.read': false,
      'users.update': false,
      'users.delete': false,
      'courses.create': false,
      'courses.read': true,
      'courses.update': false,
      'courses.delete': false,
      'settings.manage': false,
      'analytics.view': false,
      'security.manage': false
    },
    color: 'bg-green-600',
    createdAt: '2024-01-01T00:00:00Z'
  }
];

const permissionCategories = {
  'Users': ['users.create', 'users.read', 'users.update', 'users.delete'],
  'Courses': ['courses.create', 'courses.read', 'courses.update', 'courses.delete'],
  'System': ['settings.manage', 'analytics.view', 'security.manage']
};

export default function RolesPage() {
  const [roles] = useState<Role[]>(mockRoles);
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        >
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Roles & Permissions</h1>
            <p className="text-gray-600 mt-1">Manage user roles and access permissions</p>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Plus className="w-4 h-4 mr-2" />
            Create Role
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Roles List */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Shield className="w-5 h-5 text-blue-600" />
                    <span>Roles</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {roles.map((role, index) => (
                    <motion.div
                      key={role.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 + index * 0.1 }}
                      onClick={() => setSelectedRole(role)}
                      className={`p-4 rounded-lg border cursor-pointer transition-all duration-200 ${
                        selectedRole?.id === role.id 
                          ? 'border-blue-500 bg-blue-50' 
                          : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-3">
                          <div className={`w-3 h-3 rounded-full ${role.color}`} />
                          <h3 className="font-medium text-gray-900">{role.name}</h3>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Button size="sm" variant="ghost">
                            <Edit className="w-4 h-4" />
                          </Button>
                          {role.name !== 'Super Admin' && (
                            <Button size="sm" variant="ghost" className="text-red-600 hover:text-red-700">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{role.description}</p>
                      <div className="flex items-center space-x-1 text-xs text-gray-500">
                        <Users className="w-3 h-3" />
                        <span>{role.userCount.toLocaleString()} users</span>
                      </div>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Permissions Panel */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Lock className="w-5 h-5 text-purple-600" />
                    <span>
                      {selectedRole ? `${selectedRole.name} Permissions` : 'Select a Role'}
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {selectedRole ? (
                    <div className="space-y-6">
                      {/* Role Info */}
                      <div className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-center space-x-3 mb-2">
                          <div className={`w-4 h-4 rounded-full ${selectedRole.color}`} />
                          <h3 className="font-semibold text-gray-900">{selectedRole.name}</h3>
                          <Badge variant="outline">
                            {selectedRole.userCount.toLocaleString()} users
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600">{selectedRole.description}</p>
                      </div>

                      {/* Permissions */}
                      <div className="space-y-6">
                        {Object.entries(permissionCategories).map(([category, permissions]) => (
                          <div key={category}>
                            <h4 className="font-medium text-gray-900 mb-3 flex items-center space-x-2">
                              {category === 'Users' && <Users className="w-4 h-4" />}
                              {category === 'Courses' && <Eye className="w-4 h-4" />}
                              {category === 'System' && <Settings className="w-4 h-4" />}
                              <span>{category}</span>
                            </h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              {permissions.map((permission) => (
                                <div
                                  key={permission}
                                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                                >
                                  <div>
                                    <p className="text-sm font-medium text-gray-900">
                                      {permission.split('.')[1].charAt(0).toUpperCase() + 
                                       permission.split('.')[1].slice(1)}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                      {permission}
                                    </p>
                                  </div>
                                  <Switch
                                    checked={selectedRole.permissions[permission]}
                                    disabled={selectedRole.name === 'Super Admin'}
                                    onCheckedChange={() => {
                                      // Handle permission toggle
                                    }}
                                  />
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Actions */}
                      <div className="flex items-center justify-end space-x-3 pt-6 border-t">
                        <Button variant="outline">
                          Cancel
                        </Button>
                        <Button className="bg-blue-600 hover:bg-blue-700">
                          Save Changes
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <Shield className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">Select a Role</h3>
                      <p className="text-gray-500">Choose a role from the list to view and edit permissions.</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { AdminLayout } from '@/components/admin/layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  DollarSign, 
  Calendar,
  User,
  TrendingUp,
  Download,
  Filter
} from 'lucide-react';

interface Commission {
  id: string;
  affiliateId: string;
  affiliateName: string;
  affiliateEmail: string;
  referralCode: string;
  courseName: string;
  saleAmount: number;
  commissionRate: number;
  commissionAmount: number;
  status: 'Pending' | 'Approved' | 'Paid' | 'Rejected';
  saleDate: string;
  paidDate?: string;
  currency: string;
}

const mockCommissions: Commission[] = [
  {
    id: '1',
    affiliateId: '1',
    affiliateName: 'Dr. Sarah Johnson',
    affiliateEmail: 'sarah.johnson@example.com',
    referralCode: 'REF_ADV_NURSING_001',
    courseName: 'Advanced Nursing Practice',
    saleAmount: 1299,
    commissionRate: 10,
    commissionAmount: 129.90,
    status: 'Paid',
    saleDate: '2024-12-20T10:00:00Z',
    paidDate: '2024-12-22T15:30:00Z',
    currency: 'USD'
  },
  {
    id: '2',
    affiliateId: '2',
    affiliateName: 'Prof. Michael Chen',
    affiliateEmail: 'michael.chen@example.com',
    referralCode: 'REF_LEADERSHIP_002',
    courseName: 'Healthcare Leadership',
    saleAmount: 999,
    commissionRate: 12,
    commissionAmount: 119.88,
    status: 'Approved',
    saleDate: '2024-12-21T14:30:00Z',
    currency: 'USD'
  },
  {
    id: '3',
    affiliateId: '3',
    affiliateName: 'Dr. Emily Rodriguez',
    affiliateEmail: 'emily.rodriguez@example.com',
    referralCode: 'REF_EMERGENCY_003',
    courseName: 'Emergency Medicine',
    saleAmount: 1199,
    commissionRate: 10,
    commissionAmount: 119.90,
    status: 'Pending',
    saleDate: '2024-12-23T09:15:00Z',
    currency: 'USD'
  }
];

export default function CommissionsPage() {
  const [commissions] = useState<Commission[]>(mockCommissions);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredCommissions = commissions.filter(commission => {
    const matchesSearch = commission.affiliateName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         commission.referralCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         commission.courseName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || commission.status.toLowerCase() === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalStats = {
    totalCommissions: commissions.reduce((sum, c) => sum + c.commissionAmount, 0),
    pendingCommissions: commissions.filter(c => c.status === 'Pending').reduce((sum, c) => sum + c.commissionAmount, 0),
    paidCommissions: commissions.filter(c => c.status === 'Paid').reduce((sum, c) => sum + c.commissionAmount, 0),
    approvedCommissions: commissions.filter(c => c.status === 'Approved').reduce((sum, c) => sum + c.commissionAmount, 0)
  };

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
            <h1 className="text-3xl font-bold text-gray-900">Commission Management</h1>
            <p className="text-gray-600 mt-1">Track and manage affiliate commissions</p>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </motion.div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: 'Total Commissions',
              value: `$${totalStats.totalCommissions.toFixed(2)}`,
              icon: DollarSign,
              color: 'bg-blue-600'
            },
            {
              title: 'Pending',
              value: `$${totalStats.pendingCommissions.toFixed(2)}`,
              icon: Calendar,
              color: 'bg-yellow-600'
            },
            {
              title: 'Approved',
              value: `$${totalStats.approvedCommissions.toFixed(2)}`,
              icon: TrendingUp,
              color: 'bg-green-600'
            },
            {
              title: 'Paid',
              value: `$${totalStats.paidCommissions.toFixed(2)}`,
              icon: User,
              color: 'bg-purple-600'
            }
          ].map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.02 }}
            >
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    </div>
                    <div className={`p-3 rounded-xl ${stat.color}`}>
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              type="search"
              placeholder="Search commissions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="paid">Paid</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </motion.div>

        {/* Commissions Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <DollarSign className="w-5 h-5 text-green-600" />
                <span>Commission Records</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Affiliate</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Course</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Sale Amount</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Commission</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Date</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCommissions.map((commission, index) => (
                      <motion.tr
                        key={commission.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6 + index * 0.1 }}
                        className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                      >
                        <td className="py-4 px-4">
                          <div>
                            <p className="font-medium text-gray-900">{commission.affiliateName}</p>
                            <p className="text-sm text-gray-500">{commission.affiliateEmail}</p>
                            <p className="text-xs text-gray-400">{commission.referralCode}</p>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <span className="text-gray-900">{commission.courseName}</span>
                        </td>
                        <td className="py-4 px-4">
                          <span className="font-medium text-gray-900">
                            ${commission.saleAmount.toLocaleString()}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <div>
                            <span className="font-semibold text-green-600">
                              ${commission.commissionAmount.toFixed(2)}
                            </span>
                            <p className="text-xs text-gray-500">
                              {commission.commissionRate}% rate
                            </p>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <Badge 
                            variant={
                              commission.status === 'Paid' ? 'default' :
                              commission.status === 'Approved' ? 'secondary' :
                              commission.status === 'Pending' ? 'outline' : 'destructive'
                            }
                            className={
                              commission.status === 'Paid' ? 'bg-green-600 hover:bg-green-700' :
                              commission.status === 'Approved' ? 'bg-blue-600 hover:bg-blue-700' :
                              commission.status === 'Pending' ? 'border-yellow-600 text-yellow-600' :
                              'bg-red-600 hover:bg-red-700'
                            }
                          >
                            {commission.status}
                          </Badge>
                        </td>
                        <td className="py-4 px-4">
                          <div className="text-sm">
                            <p className="text-gray-900">
                              {new Date(commission.saleDate).toLocaleDateString()}
                            </p>
                            {commission.paidDate && (
                              <p className="text-gray-500">
                                Paid: {new Date(commission.paidDate).toLocaleDateString()}
                              </p>
                            )}
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center space-x-2">
                            {commission.status === 'Pending' && (
                              <>
                                <Button size="sm" className="bg-green-600 hover:bg-green-700">
                                  Approve
                                </Button>
                                <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700">
                                  Reject
                                </Button>
                              </>
                            )}
                            {commission.status === 'Approved' && (
                              <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                                Mark Paid
                              </Button>
                            )}
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </AdminLayout>
  );
}
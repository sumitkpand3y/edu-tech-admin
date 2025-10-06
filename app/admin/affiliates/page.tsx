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
  Plus, 
  Share2, 
  TrendingUp, 
  DollarSign,
  Eye,
  Copy,
  ExternalLink,
  Users
} from 'lucide-react';
import { mockReferralLinks } from '@/lib/data/mock-data';
import { ReferralLink } from '@/types/admin';

export default function AffiliatesPage() {
  const [referralLinks] = useState<ReferralLink[]>(mockReferralLinks);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredLinks = referralLinks.filter(link => 
    link.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalStats = {
    totalLinks: referralLinks.length,
    totalClicks: referralLinks.reduce((sum, link) => sum + link.clicks, 0),
    totalConversions: referralLinks.reduce((sum, link) => sum + link.conversions, 0),
    totalRevenue: referralLinks.reduce((sum, link) => sum + link.revenue, 0)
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
            <h1 className="text-3xl font-bold text-gray-900">Affiliate & Referral Management</h1>
            <p className="text-gray-600 mt-1">Track and manage referral links and affiliate performance</p>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Plus className="w-4 h-4 mr-2" />
            Generate New Link
          </Button>
        </motion.div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: 'Active Links',
              value: totalStats.totalLinks,
              icon: Share2,
              color: 'bg-blue-600'
            },
            {
              title: 'Total Clicks',
              value: totalStats.totalClicks.toLocaleString(),
              icon: Eye,
              color: 'bg-green-600'
            },
            {
              title: 'Conversions',
              value: totalStats.totalConversions,
              icon: TrendingUp,
              color: 'bg-purple-600'
            },
            {
              title: 'Revenue Generated',
              value: `$${totalStats.totalRevenue.toLocaleString()}`,
              icon: DollarSign,
              color: 'bg-orange-600'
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

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="relative max-w-md"
        >
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            type="search"
            placeholder="Search referral links..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </motion.div>

        {/* Referral Links Table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Share2 className="w-5 h-5 text-blue-600" />
                <span>Referral Links</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Link Code</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Course</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Clicks</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Conversions</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Revenue</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredLinks.map((link, index) => (
                      <motion.tr
                        key={link.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6 + index * 0.1 }}
                        className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                      >
                        <td className="py-4 px-4">
                          <div>
                            <p className="font-medium text-gray-900">{link.code}</p>
                            <p className="text-sm text-gray-500">
                              Created {new Date(link.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <span className="text-gray-900">Advanced Nursing Practice</span>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center space-x-1">
                            <Eye className="w-4 h-4 text-gray-400" />
                            <span className="font-medium">{link.clicks}</span>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center space-x-1">
                            <TrendingUp className="w-4 h-4 text-green-500" />
                            <span className="font-medium">{link.conversions}</span>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <span className="font-semibold text-green-600">
                            ${link.revenue.toLocaleString()}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <Badge 
                            variant={link.status === 'Active' ? 'default' : 'secondary'}
                            className={link.status === 'Active' ? 'bg-green-600 hover:bg-green-700' : ''}
                          >
                            {link.status}
                          </Badge>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center space-x-2">
                            <Button size="sm" variant="outline" className="hover:bg-blue-50">
                              <Copy className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="outline" className="hover:bg-blue-50">
                              <ExternalLink className="w-4 h-4" />
                            </Button>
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
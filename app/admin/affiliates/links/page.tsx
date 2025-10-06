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
  Copy,
  ExternalLink,
  Edit,
  Trash2,
  Eye,
  TrendingUp
} from 'lucide-react';
import { mockReferralLinks } from '@/lib/data/mock-data';
import { ReferralLink } from '@/types/admin';

export default function ReferralLinksPage() {
  const [referralLinks] = useState<ReferralLink[]>(mockReferralLinks);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredLinks = referralLinks.filter(link => 
    link.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
            <h1 className="text-3xl font-bold text-gray-900">Referral Links</h1>
            <p className="text-gray-600 mt-1">Generate and manage referral links</p>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Plus className="w-4 h-4 mr-2" />
            Generate Link
          </Button>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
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
          transition={{ delay: 0.2 }}
        >
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Share2 className="w-5 h-5 text-blue-600" />
                <span>Active Referral Links</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Link Code</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Course/Product</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Performance</th>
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
                        transition={{ delay: 0.3 + index * 0.1 }}
                        className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                      >
                        <td className="py-4 px-4">
                          <div>
                            <p className="font-medium text-gray-900">{link.code}</p>
                            <p className="text-sm text-gray-500 truncate max-w-xs">
                              {link.url}
                            </p>
                            <p className="text-xs text-gray-400">
                              Created {new Date(link.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <span className="text-gray-900">Advanced Nursing Practice</span>
                        </td>
                        <td className="py-4 px-4">
                          <div className="space-y-1">
                            <div className="flex items-center space-x-2 text-sm">
                              <Eye className="w-4 h-4 text-gray-400" />
                              <span>{link.clicks} clicks</span>
                            </div>
                            <div className="flex items-center space-x-2 text-sm">
                              <TrendingUp className="w-4 h-4 text-green-500" />
                              <span>{link.conversions} conversions</span>
                            </div>
                            <div className="text-xs text-gray-500">
                              {((link.conversions / link.clicks) * 100).toFixed(1)}% conversion rate
                            </div>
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
                            <Button size="sm" variant="outline" title="Copy Link">
                              <Copy className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="outline" title="Open Link">
                              <ExternalLink className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="outline" title="Edit">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700" title="Delete">
                              <Trash2 className="w-4 h-4" />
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
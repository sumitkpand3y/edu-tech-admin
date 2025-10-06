'use client';

import { motion } from 'framer-motion';
import { AdminLayout } from '@/components/admin/layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartCard } from '@/components/admin/dashboard/chart-card';
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  Share2,
  Eye,
  Target
} from 'lucide-react';

const performanceData = [
  { name: 'Jan', clicks: 1200, conversions: 45, revenue: 5850 },
  { name: 'Feb', clicks: 1450, conversions: 62, revenue: 8060 },
  { name: 'Mar', clicks: 1680, conversions: 78, revenue: 10140 },
  { name: 'Apr', clicks: 1920, conversions: 89, revenue: 11570 },
  { name: 'May', clicks: 2150, conversions: 102, revenue: 13260 },
  { name: 'Jun', clicks: 2380, conversions: 118, revenue: 15340 }
];

const topPerformers = [
  {
    id: '1',
    name: 'Dr. Sarah Johnson',
    email: 'sarah.johnson@example.com',
    links: 5,
    clicks: 2450,
    conversions: 89,
    revenue: 11570,
    conversionRate: 3.6
  },
  {
    id: '2',
    name: 'Prof. Michael Chen',
    email: 'michael.chen@example.com',
    links: 3,
    clicks: 1890,
    conversions: 67,
    revenue: 8710,
    conversionRate: 3.5
  },
  {
    id: '3',
    name: 'Dr. Emily Rodriguez',
    email: 'emily.rodriguez@example.com',
    links: 4,
    clicks: 1650,
    conversions: 52,
    revenue: 6760,
    conversionRate: 3.2
  }
];

export default function PerformancePage() {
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
            <h1 className="text-3xl font-bold text-gray-900">Affiliate Performance</h1>
            <p className="text-gray-600 mt-1">Track referral performance and analytics</p>
          </div>
        </motion.div>

        {/* Performance Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: 'Total Clicks',
              value: '12,847',
              change: 15.2,
              icon: Eye,
              color: 'bg-blue-600'
            },
            {
              title: 'Conversions',
              value: '453',
              change: 23.1,
              icon: Target,
              color: 'bg-green-600'
            },
            {
              title: 'Conversion Rate',
              value: '3.5%',
              change: 0.8,
              icon: TrendingUp,
              color: 'bg-purple-600'
            },
            {
              title: 'Revenue Generated',
              value: '$58,940',
              change: 18.7,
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
                      <div className="flex items-baseline space-x-2">
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <span className="text-sm font-medium text-green-600">
                          +{stat.change}%
                        </span>
                      </div>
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

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <ChartCard
            title="Clicks & Conversions Trend"
            data={performanceData}
            type="line"
            dataKey="clicks"
            color="#3B82F6"
            index={0}
          />
          <ChartCard
            title="Revenue Growth"
            data={performanceData}
            type="bar"
            dataKey="revenue"
            color="#10B981"
            index={1}
          />
        </div>

        {/* Top Performers */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="w-5 h-5 text-purple-600" />
                <span>Top Performing Affiliates</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Affiliate</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Links</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Clicks</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Conversions</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Rate</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Revenue</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topPerformers.map((performer, index) => (
                      <motion.tr
                        key={performer.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                        className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                      >
                        <td className="py-4 px-4">
                          <div>
                            <p className="font-medium text-gray-900">{performer.name}</p>
                            <p className="text-sm text-gray-500">{performer.email}</p>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <span className="text-gray-900">{performer.links}</span>
                        </td>
                        <td className="py-4 px-4">
                          <span className="text-gray-900">{performer.clicks.toLocaleString()}</span>
                        </td>
                        <td className="py-4 px-4">
                          <span className="text-gray-900">{performer.conversions}</span>
                        </td>
                        <td className="py-4 px-4">
                          <span className="text-green-600 font-medium">{performer.conversionRate}%</span>
                        </td>
                        <td className="py-4 px-4">
                          <span className="font-semibold text-green-600">
                            ${performer.revenue.toLocaleString()}
                          </span>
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
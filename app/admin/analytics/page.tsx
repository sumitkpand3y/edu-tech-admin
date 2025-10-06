'use client';

import { motion } from 'framer-motion';
import { AdminLayout } from '@/components/admin/layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartCard } from '@/components/admin/dashboard/chart-card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Eye,
  Globe,
  Clock,
  Download,
  RefreshCw
} from 'lucide-react';
import { mockAnalytics } from '@/lib/data/mock-data';

export default function AnalyticsPage() {
  const analytics = mockAnalytics;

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
            <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
            <p className="text-gray-600 mt-1">Track website performance and user engagement</p>
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="outline">
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
          </div>
        </motion.div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: 'Page Views',
              value: analytics.pageViews.total.toLocaleString(),
              change: analytics.pageViews.change,
              icon: Eye,
              color: 'bg-blue-600'
            },
            {
              title: 'Unique Visitors',
              value: analytics.uniqueVisitors.total.toLocaleString(),
              change: analytics.uniqueVisitors.change,
              icon: Users,
              color: 'bg-green-600'
            },
            {
              title: 'Bounce Rate',
              value: `${analytics.bounceRate.rate}%`,
              change: analytics.bounceRate.change,
              icon: TrendingUp,
              color: 'bg-orange-600'
            },
            {
              title: 'Avg. Session Duration',
              value: `${Math.floor(analytics.avgSessionDuration.duration / 60)}m ${analytics.avgSessionDuration.duration % 60}s`,
              change: analytics.avgSessionDuration.change,
              icon: Clock,
              color: 'bg-purple-600'
            }
          ].map((metric, index) => (
            <motion.div
              key={metric.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.02 }}
            >
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">{metric.title}</p>
                      <div className="flex items-baseline space-x-2">
                        <p className="text-2xl font-bold text-gray-900">{metric.value}</p>
                        <span className={`text-sm font-medium ${
                          metric.change > 0 ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {metric.change > 0 ? '+' : ''}{metric.change}%
                        </span>
                      </div>
                    </div>
                    <div className={`p-3 rounded-xl ${metric.color}`}>
                      <metric.icon className="w-6 h-6 text-white" />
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
            title="Page Views Trend"
            data={analytics.pageViews.data}
            type="line"
            dataKey="views"
            color="#3B82F6"
            index={0}
          />
          <ChartCard
            title="Unique Visitors"
            data={analytics.uniqueVisitors.data}
            type="bar"
            dataKey="visitors"
            color="#10B981"
            index={1}
          />
        </div>

        {/* Top Pages & Traffic Sources */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Top Pages */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="w-5 h-5 text-blue-600" />
                  <span>Top Pages</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analytics.topPages.map((page, index) => (
                    <motion.div
                      key={page.page}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <div>
                        <p className="font-medium text-gray-900">{page.page}</p>
                        <p className="text-sm text-gray-500">{page.views.toLocaleString()} views</p>
                      </div>
                      <Badge 
                        variant="outline" 
                        className={page.change > 0 ? 'text-green-600 border-green-600' : 'text-red-600 border-red-600'}
                      >
                        {page.change > 0 ? '+' : ''}{page.change}%
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Traffic Sources */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Globe className="w-5 h-5 text-green-600" />
                  <span>Traffic Sources</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analytics.trafficSources.map((source, index) => (
                    <motion.div
                      key={source.source}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      className="flex items-center justify-between"
                    >
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <p className="font-medium text-gray-900">{source.source}</p>
                          <span className="text-sm text-gray-600">{source.percentage}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${source.percentage}%` }}
                            transition={{ delay: 0.6 + index * 0.1, duration: 0.8 }}
                            className="bg-blue-600 h-2 rounded-full"
                          />
                        </div>
                        <p className="text-sm text-gray-500 mt-1">
                          {source.visitors.toLocaleString()} visitors
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </AdminLayout>
  );
}
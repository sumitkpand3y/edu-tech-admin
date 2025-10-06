'use client';

import { motion } from 'framer-motion';
import { AdminLayout } from '@/components/admin/layout';
import { StatsCard } from '@/components/admin/dashboard/stats-card';
import { ChartCard } from '@/components/admin/dashboard/chart-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  BookOpen, 
  Users, 
  DollarSign, 
  Share2, 
  TrendingUp, 
  Clock,
  Star,
  Target
} from 'lucide-react';

const statsData = [
  {
    title: 'Total Courses',
    value: 45,
    change: 12.5,
    icon: BookOpen,
    color: 'bg-blue-600'
  },
  {
    title: 'Total Users',
    value: 12847,
    change: 28.3,
    icon: Users,
    color: 'bg-green-600'
  },
  {
    title: 'Revenue',
    value: '$2,847,563',
    change: 15.7,
    icon: DollarSign,
    color: 'bg-purple-600'
  },
  {
    title: 'Referrals',
    value: 1234,
    change: 42.1,
    icon: Share2,
    color: 'bg-orange-600'
  }
];

const revenueData = [
  { name: 'Jan', value: 145000 },
  { name: 'Feb', value: 178000 },
  { name: 'Mar', value: 195000 },
  { name: 'Apr', value: 234000 },
  { name: 'May', value: 267000 },
  { name: 'Jun', value: 298000 },
];

const enrollmentData = [
  { name: 'Jan', value: 850 },
  { name: 'Feb', value: 920 },
  { name: 'Mar', value: 1120 },
  { name: 'Apr', value: 1340 },
  { name: 'May', value: 1450 },
  { name: 'Jun', value: 1680 },
];

const recentEnrollments = [
  {
    id: 1,
    student: 'Sarah Johnson',
    course: 'Advanced Nursing Practice',
    avatar: 'https://images.pexels.com/photos/5327656/pexels-photo-5327656.jpeg?auto=compress&cs=tinysrgb&w=50',
    amount: '$1,299',
    time: '5 minutes ago'
  },
  {
    id: 2,
    student: 'Michael Chen',
    course: 'Emergency Medicine Fundamentals',
    avatar: 'https://images.pexels.com/photos/5452201/pexels-photo-5452201.jpeg?auto=compress&cs=tinysrgb&w=50',
    amount: '$899',
    time: '12 minutes ago'
  },
  {
    id: 3,
    student: 'Emily Rodriguez',
    course: 'Healthcare Leadership',
    avatar: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=50',
    amount: '$1,199',
    time: '1 hour ago'
  }
];

const topPerformingCourses = [
  {
    id: 1,
    title: 'Advanced Nursing Practice',
    enrollments: 234,
    rating: 4.9,
    revenue: '$304,566'
  },
  {
    id: 2,
    title: 'Emergency Medicine Fundamentals',
    enrollments: 198,
    rating: 4.8,
    revenue: '$177,802'
  },
  {
    id: 3,
    title: 'Healthcare Leadership',
    enrollments: 165,
    rating: 4.7,
    revenue: '$197,835'
  }
];

export default function AdminDashboard() {
  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Welcome back, John!</h1>
              <p className="text-blue-100 text-lg">
                Here's what's happening with your academy today.
              </p>
            </div>
            <div className="hidden md:block">
              <div className="text-right">
                <p className="text-2xl font-bold">{new Date().toLocaleDateString()}</p>
                <p className="text-blue-100">Today's Performance</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsData.map((stat, index) => (
            <StatsCard
              key={stat.title}
              {...stat}
              index={index}
            />
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <ChartCard
            title="Revenue Trend"
            data={revenueData}
            type="line"
            dataKey="value"
            color="#3B82F6"
            index={0}
          />
          <ChartCard
            title="Monthly Enrollments"
            data={enrollmentData}
            type="bar"
            dataKey="value"
            color="#10B981"
            index={1}
          />
        </div>

        {/* Recent Activity & Top Courses */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Enrollments */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-blue-600" />
                  <span>Recent Enrollments</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentEnrollments.map((enrollment) => (
                  <motion.div
                    key={enrollment.id}
                    whileHover={{ scale: 1.02 }}
                    className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <Avatar>
                      <AvatarImage src={enrollment.avatar} />
                      <AvatarFallback>{enrollment.student.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900 truncate">
                        {enrollment.student}
                      </p>
                      <p className="text-sm text-gray-500 truncate">
                        {enrollment.course}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">
                        {enrollment.amount}
                      </p>
                      <p className="text-xs text-gray-500">
                        {enrollment.time}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Top Performing Courses */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center space-x-2">
                  <Target className="w-5 h-5 text-green-600" />
                  <span>Top Performing Courses</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {topPerformingCourses.map((course, index) => (
                  <motion.div
                    key={course.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + index * 0.1, duration: 0.4 }}
                    className="flex items-center justify-between p-3 rounded-lg bg-gray-50"
                  >
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-gray-900 truncate mb-1">
                        {course.title}
                      </h4>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span>{course.enrollments} students</span>
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          <span>{course.rating}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant="outline" className="font-semibold text-green-600">
                        {course.revenue}
                      </Badge>
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </AdminLayout>
  );
}
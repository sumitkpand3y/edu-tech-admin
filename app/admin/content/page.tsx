'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { AdminLayout } from '@/components/admin/layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  Calendar, 
  BookOpen,
  Plus,
  Eye,
  Edit,
  Trash2,
  TrendingUp
} from 'lucide-react';
import Link from 'next/link';

export default function ContentPage() {
  const contentStats = [
    {
      title: 'Blog Posts',
      count: 45,
      published: 38,
      drafts: 7,
      icon: FileText,
      color: 'bg-blue-600',
      href: '/admin/content/blog'
    },
    {
      title: 'Events',
      count: 12,
      published: 8,
      drafts: 4,
      icon: Calendar,
      color: 'bg-green-600',
      href: '/admin/content/events'
    },
    {
      title: 'Journals',
      count: 23,
      published: 20,
      drafts: 3,
      icon: BookOpen,
      color: 'bg-purple-600',
      href: '/admin/content/journals'
    }
  ];

  const recentContent = [
    {
      id: 1,
      title: 'The Future of Healthcare Education',
      type: 'Blog Post',
      status: 'Published',
      author: 'Dr. Sarah Johnson',
      date: '2024-12-20',
      views: 1250
    },
    {
      id: 2,
      title: 'Healthcare Innovation Summit 2025',
      type: 'Event',
      status: 'Published',
      author: 'Admin',
      date: '2024-12-19',
      views: 890
    },
    {
      id: 3,
      title: 'Evidence-Based Practice in Modern Nursing',
      type: 'Journal',
      status: 'Draft',
      author: 'Prof. Michael Chen',
      date: '2024-12-18',
      views: 0
    }
  ];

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
            <h1 className="text-3xl font-bold text-gray-900">Content Management</h1>
            <p className="text-gray-600 mt-1">Manage blog posts, events, and journal articles</p>
          </div>
        </motion.div>

        {/* Content Type Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {contentStats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.02 }}
            >
              <Link href={stat.href}>
                <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-3 rounded-xl ${stat.color}`}>
                        <stat.icon className="w-6 h-6 text-white" />
                      </div>
                      <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                        <Plus className="w-4 h-4 mr-1" />
                        Add
                      </Button>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{stat.title}</h3>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Total</span>
                        <span className="font-semibold">{stat.count}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Published</span>
                        <Badge className="bg-green-600">{stat.published}</Badge>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Drafts</span>
                        <Badge variant="outline">{stat.drafts}</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Recent Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                <span>Recent Content</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Title</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Type</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Author</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Views</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentContent.map((content, index) => (
                      <motion.tr
                        key={content.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 + index * 0.1 }}
                        className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                      >
                        <td className="py-4 px-4">
                          <div>
                            <p className="font-medium text-gray-900">{content.title}</p>
                            <p className="text-sm text-gray-500">{content.date}</p>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <Badge variant="outline">{content.type}</Badge>
                        </td>
                        <td className="py-4 px-4">
                          <span className="text-gray-900">{content.author}</span>
                        </td>
                        <td className="py-4 px-4">
                          <Badge 
                            variant={content.status === 'Published' ? 'default' : 'secondary'}
                            className={content.status === 'Published' ? 'bg-green-600 hover:bg-green-700' : ''}
                          >
                            {content.status}
                          </Badge>
                        </td>
                        <td className="py-4 px-4">
                          <span className="text-gray-900">{content.views.toLocaleString()}</span>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center space-x-2">
                            <Button size="sm" variant="outline">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700">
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
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AdminLayout } from '@/components/admin/layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Search, 
  Plus, 
  Edit, 
  Trash2, 
  UserCheck,
  BookOpen,
  Star,
  Mail,
  Linkedin,
  Twitter,
  Filter,
  Award
} from 'lucide-react';
import { mockFaculty } from '@/lib/data/mock-data';
import { Faculty } from '@/types/admin';

export default function FacultyPage() {
  const [faculty] = useState<Faculty[]>(mockFaculty);
  const [searchQuery, setSearchQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('all');

  const filteredFaculty = faculty.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         member.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         member.specialization.some(spec => spec.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesDepartment = departmentFilter === 'all' || member.department.toLowerCase() === departmentFilter;
    return matchesSearch && matchesDepartment;
  });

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
            <h1 className="text-3xl font-bold text-gray-900">Faculty Management</h1>
            <p className="text-gray-600 mt-1">Manage faculty members and their profiles</p>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Plus className="w-4 h-4 mr-2" />
            Add Faculty
          </Button>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              type="search"
              placeholder="Search faculty..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Departments</option>
              <option value="nursing">Nursing</option>
              <option value="medicine">Medicine</option>
              <option value="pharmacy">Pharmacy</option>
              <option value="public health">Public Health</option>
            </select>
          </div>
        </motion.div>

        {/* Faculty Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredFaculty.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                whileHover={{ scale: 1.02 }}
                className="group"
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="text-center mb-4">
                      <Avatar className="w-20 h-20 mx-auto mb-4">
                        <AvatarImage src={member.image} />
                        <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      
                      <div className="absolute top-4 right-4">
                        <Badge 
                          variant={member.status === 'Active' ? 'default' : 'secondary'}
                          className={member.status === 'Active' ? 'bg-green-600 hover:bg-green-700' : ''}
                        >
                          {member.status}
                        </Badge>
                      </div>

                      <h3 className="font-semibold text-lg text-gray-900 mb-1">
                        {member.name}
                      </h3>
                      <p className="text-sm text-gray-600 mb-1">{member.title}</p>
                      <p className="text-xs text-gray-500">{member.department}</p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center space-x-1">
                          <BookOpen className="w-4 h-4 text-gray-400" />
                          <span>Courses</span>
                        </div>
                        <span className="font-medium">{member.coursesAssigned}</span>
                      </div>
                      
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          <span>Rating</span>
                        </div>
                        <span className="font-medium">{member.rating}</span>
                      </div>
                      
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center space-x-1">
                          <Award className="w-4 h-4 text-gray-400" />
                          <span>Experience</span>
                        </div>
                        <span className="font-medium">{member.experience} years</span>
                      </div>

                      <div className="text-sm">
                        <p className="font-medium mb-1 text-gray-700">Specializations:</p>
                        <div className="flex flex-wrap gap-1">
                          {member.specialization.slice(0, 3).map((spec) => (
                            <Badge key={spec} variant="outline" className="text-xs">
                              {spec}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="text-sm">
                        <p className="font-medium mb-1 text-gray-700">Qualifications:</p>
                        <div className="space-y-1">
                          {member.qualifications.slice(0, 2).map((qual, idx) => (
                            <p key={idx} className="text-xs text-gray-600">• {qual}</p>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t">
                        <div className="flex items-center space-x-2">
                          <Button size="sm" variant="outline" title="Email">
                            <Mail className="w-4 h-4" />
                          </Button>
                          {member.social.linkedin && (
                            <Button size="sm" variant="outline" title="LinkedIn">
                              <Linkedin className="w-4 h-4" />
                            </Button>
                          )}
                          {member.social.twitter && (
                            <Button size="sm" variant="outline" title="Twitter">
                              <Twitter className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                        <div className="flex items-center space-x-1">
                          <Button size="sm" variant="outline" title="Edit">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700" title="Delete">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredFaculty.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <UserCheck className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No faculty members found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria.</p>
          </motion.div>
        )}
      </div>
    </AdminLayout>
  );
}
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
  Users,
  BookOpen,
  Star,
  Mail,
  Linkedin,
  Twitter
} from 'lucide-react';
import { mockFaculty } from '@/lib/data/mock-data';
import { Faculty } from '@/types/admin';

export default function InstructorsPage() {
  const [instructors] = useState<Faculty[]>(mockFaculty);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredInstructors = instructors.filter(instructor => 
    instructor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    instructor.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
    instructor.specialization.some(spec => spec.toLowerCase().includes(searchQuery.toLowerCase()))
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
            <h1 className="text-3xl font-bold text-gray-900">Instructors</h1>
            <p className="text-gray-600 mt-1">Manage course instructors and faculty</p>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Plus className="w-4 h-4 mr-2" />
            Add Instructor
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
            placeholder="Search instructors..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </motion.div>

        {/* Instructors Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredInstructors.map((instructor, index) => (
              <motion.div
                key={instructor.id}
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
                        <AvatarImage src={instructor.image} />
                        <AvatarFallback>{instructor.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      
                      <div className="absolute top-4 right-4">
                        <Badge 
                          variant={instructor.status === 'Active' ? 'default' : 'secondary'}
                          className={instructor.status === 'Active' ? 'bg-green-600 hover:bg-green-700' : ''}
                        >
                          {instructor.status}
                        </Badge>
                      </div>

                      <h3 className="font-semibold text-lg text-gray-900 mb-1">
                        {instructor.name}
                      </h3>
                      <p className="text-sm text-gray-600 mb-2">{instructor.title}</p>
                      <p className="text-xs text-gray-500">{instructor.department}</p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center space-x-1">
                          <BookOpen className="w-4 h-4 text-gray-400" />
                          <span>{instructor.coursesAssigned} courses</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          <span>{instructor.rating}</span>
                        </div>
                      </div>

                      <div className="text-sm text-gray-600">
                        <p className="font-medium mb-1">Specializations:</p>
                        <div className="flex flex-wrap gap-1">
                          {instructor.specialization.slice(0, 3).map((spec) => (
                            <Badge key={spec} variant="outline" className="text-xs">
                              {spec}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="text-sm text-gray-600">
                        <p>{instructor.experience} years experience</p>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t">
                        <div className="flex items-center space-x-2">
                          <Button size="sm" variant="outline">
                            <Mail className="w-4 h-4" />
                          </Button>
                          {instructor.social.linkedin && (
                            <Button size="sm" variant="outline">
                              <Linkedin className="w-4 h-4" />
                            </Button>
                          )}
                          {instructor.social.twitter && (
                            <Button size="sm" variant="outline">
                              <Twitter className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                        <div className="flex items-center space-x-1">
                          <Button size="sm" variant="outline">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700">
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

        {filteredInstructors.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No instructors found</h3>
            <p className="text-gray-500">Try adjusting your search criteria.</p>
          </motion.div>
        )}
      </div>
    </AdminLayout>
  );
}
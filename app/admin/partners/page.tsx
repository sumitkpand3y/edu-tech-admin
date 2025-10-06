'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AdminLayout } from '@/components/admin/layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Search, 
  Plus, 
  Edit, 
  Trash2, 
  Building2,
  ExternalLink,
  Users,
  BookOpen,
  Filter,
  Eye
} from 'lucide-react';

interface Partner {
  id: string;
  name: string;
  logo: string;
  description: string;
  website: string;
  type: 'Hospital' | 'University' | 'Research Institute' | 'Government' | 'NGO';
  status: 'Active' | 'Inactive';
  coursesOffered: number;
  studentsEnrolled: number;
  partnershipDate: string;
  contactPerson: {
    name: string;
    email: string;
    phone: string;
  };
  location: string;
  specializations: string[];
}

const mockPartners: Partner[] = [
  {
    id: '1',
    name: 'Aster Hospitals',
    logo: 'https://images.pexels.com/photos/4021779/pexels-photo-4021779.jpeg?auto=compress&cs=tinysrgb&w=200',
    description: 'Leading healthcare provider in the Middle East with over 30 years of excellence in patient care.',
    website: 'https://asterhospitals.com',
    type: 'Hospital',
    status: 'Active',
    coursesOffered: 15,
    studentsEnrolled: 2847,
    partnershipDate: '2020-01-15',
    contactPerson: {
      name: 'Dr. Ahmed Al-Rashid',
      email: 'ahmed.rashid@asterhospitals.com',
      phone: '+971-4-123-4567'
    },
    location: 'Dubai, UAE',
    specializations: ['Cardiology', 'Oncology', 'Neurology', 'Emergency Medicine']
  },
  {
    id: '2',
    name: 'Dubai Health Authority',
    logo: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=200',
    description: 'Government health authority responsible for healthcare regulation and development in Dubai.',
    website: 'https://dha.gov.ae',
    type: 'Government',
    status: 'Active',
    coursesOffered: 8,
    studentsEnrolled: 1245,
    partnershipDate: '2021-03-20',
    contactPerson: {
      name: 'Dr. Fatima Al-Zahra',
      email: 'fatima.zahra@dha.gov.ae',
      phone: '+971-4-987-6543'
    },
    location: 'Dubai, UAE',
    specializations: ['Public Health', 'Healthcare Management', 'Policy Development']
  }
];

export default function PartnersPage() {
  const [partners] = useState<Partner[]>(mockPartners);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');

  const filteredPartners = partners.filter(partner => {
    const matchesSearch = partner.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         partner.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === 'all' || partner.type.toLowerCase() === typeFilter;
    return matchesSearch && matchesType;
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
            <h1 className="text-3xl font-bold text-gray-900">Partners</h1>
            <p className="text-gray-600 mt-1">Manage healthcare partners and collaborations</p>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Plus className="w-4 h-4 mr-2" />
            Add Partner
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
              placeholder="Search partners..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Types</option>
              <option value="hospital">Hospital</option>
              <option value="university">University</option>
              <option value="research institute">Research Institute</option>
              <option value="government">Government</option>
              <option value="ngo">NGO</option>
            </select>
          </div>
        </motion.div>

        {/* Partners Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          <AnimatePresence>
            {filteredPartners.map((partner, index) => (
              <motion.div
                key={partner.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                whileHover={{ scale: 1.02 }}
                className="group"
              >
                <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-4">
                        <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                          <img
                            src={partner.logo}
                            alt={partner.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 mb-1">
                            {partner.name}
                          </h3>
                          <div className="flex items-center space-x-2">
                            <Badge variant="outline">{partner.type}</Badge>
                            <Badge 
                              variant={partner.status === 'Active' ? 'default' : 'secondary'}
                              className={partner.status === 'Active' ? 'bg-green-600 hover:bg-green-700' : ''}
                            >
                              {partner.status}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Button size="sm" variant="outline" title="Visit Website">
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline" title="View Details">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline" title="Edit">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700" title="Delete">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {partner.description}
                    </p>

                    <div className="space-y-3 mb-4">
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center space-x-1">
                          <BookOpen className="w-4 h-4 text-gray-400" />
                          <span>Courses Offered</span>
                        </div>
                        <span className="font-semibold">{partner.coursesOffered}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center space-x-1">
                          <Users className="w-4 h-4 text-gray-400" />
                          <span>Students Enrolled</span>
                        </div>
                        <span className="font-semibold">{partner.studentsEnrolled.toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="mb-4">
                      <p className="text-sm text-gray-600 mb-2">
                        <strong>Location:</strong> {partner.location}
                      </p>
                      <p className="text-sm text-gray-600 mb-2">
                        <strong>Partnership Since:</strong> {new Date(partner.partnershipDate).toLocaleDateString()}
                      </p>
                      <p className="text-sm text-gray-600">
                        <strong>Contact:</strong> {partner.contactPerson.name} ({partner.contactPerson.email})
                      </p>
                    </div>

                    <div className="border-t pt-4">
                      <p className="text-sm text-gray-600 mb-2">
                        <strong>Specializations:</strong>
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {partner.specializations.map((spec) => (
                          <Badge key={spec} variant="outline" className="text-xs">
                            {spec}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredPartners.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <Building2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No partners found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria.</p>
          </motion.div>
        )}
      </div>
    </AdminLayout>
  );
}
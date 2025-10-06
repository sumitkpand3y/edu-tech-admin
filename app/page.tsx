'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, BookOpen, Users, Award, Globe } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                <span className="text-white text-lg font-bold">AHA</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Aster Health Academy</h1>
                <p className="text-sm text-gray-600">Excellence in Healthcare Education</p>
              </div>
            </div>
            <Link href="/admin">
              <Button className="bg-blue-600 hover:bg-blue-700">
                Admin Panel
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-8 leading-tight">
              Transform Your
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent block">
                Healthcare Career
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
              Join thousands of healthcare professionals advancing their careers through 
              our world-class educational programs, cutting-edge curriculum, and expert-led instruction.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 justify-center mb-16"
          >
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-4">
              Explore Courses
              <BookOpen className="w-5 h-5 ml-2" />
            </Button>
            <Link href="/admin">
              <Button size="lg" variant="outline" className="text-lg px-8 py-4">
                Admin Dashboard
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </motion.div>

          {/* Feature Cards */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20"
          >
            {[
              {
                icon: BookOpen,
                title: "Expert-Led Courses",
                description: "Learn from industry leaders and certified professionals with years of practical experience."
              },
              {
                icon: Users,
                title: "Global Community",
                description: "Connect with healthcare professionals from around the world and build lasting networks."
              },
              {
                icon: Award,
                title: "Certified Programs",
                description: "Earn industry-recognized certifications that advance your career and credibility."
              }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                whileHover={{ scale: 1.05, y: -10 }}
                transition={{ duration: 0.3 }}
                className="bg-white/60 backdrop-blur-sm border border-gray-200 rounded-2xl p-8 shadow-lg hover:shadow-xl"
              >
                <feature.icon className="w-12 h-12 text-blue-600 mb-6 mx-auto" />
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          >
            {[
              { number: "12,000+", label: "Students Enrolled" },
              { number: "45+", label: "Expert Courses" },
              { number: "98%", label: "Completion Rate" },
              { number: "50+", label: "Countries Served" }
            ].map((stat, index) => (
              <div key={stat.label}>
                <motion.div
                  initial={{ scale: 0.5 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="text-4xl font-bold text-blue-600 mb-2"
                >
                  {stat.number}
                </motion.div>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">AHA</span>
            </div>
            <span className="text-xl font-semibold">Aster Health Academy</span>
          </div>
          <p className="text-gray-400 mb-6">
            Empowering healthcare professionals worldwide through excellence in education.
          </p>
          <div className="flex justify-center space-x-6">
            <Globe className="w-5 h-5 text-gray-400" />
            <span className="text-gray-400">© 2025 Aster Health Academy. All rights reserved.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
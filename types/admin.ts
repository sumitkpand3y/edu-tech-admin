export interface Course {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  category: string;
  subcategory: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  startDate: string;
  endDate: string;
  format: string;
  language: string;
  instructor: Instructor;
  additionalInstructors?: Instructor[];
  partner: Partner;
  pricing: Pricing;
  stats: CourseStats;
  badges: string[];
  image: string;
  curriculum: CurriculumSection[];
  features: string[];
  requirements: string[];
  outcomes: string[];
  status: 'Draft' | 'Published' | 'Archived';
  createdAt: string;
  updatedAt: string;
}

export interface Instructor {
  name: string;
  title: string;
  organization: string;
  image: string;
  bio?: string;
  credentials?: string[];
  social?: {
    linkedin?: string;
    twitter?: string;
  };
}

export interface Partner {
  name: string;
  logo: string;
  description: string;
  website: string;
}

export interface Pricing {
  regions: {
    [region: string]: {
      currency: string;
      price: number;
      originalPrice: number;
    };
  };
}

export interface CourseStats {
  rating: number;
  reviews: number;
  students: number;
  enrollments: number;
  completionRate: number;
}

export interface CurriculumSection {
  title: string;
  duration: string;
  modules: CurriculumModule[];
}

export interface CurriculumModule {
  title: string;
  duration: string;
  topics: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Editor' | 'Learner';
  status: 'Active' | 'Inactive' | 'Suspended';
  lastLogin: string;
  createdAt: string;
  avatar?: string;
}

export interface ReferralLink {
  id: string;
  userId: string;
  courseId?: number;
  productId?: string;
  code: string;
  url: string;
  clicks: number;
  conversions: number;
  revenue: number;
  status: 'Active' | 'Inactive';
  createdAt: string;
  expiresAt?: string;
}

export interface Coupon {
  id: string;
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  description: string;
  minPurchase?: number;
  maxDiscount?: number;
  usageLimit?: number;
  usedCount: number;
  validFrom: string;
  validTo: string;
  status: 'Active' | 'Inactive' | 'Expired';
  courses?: number[];
}

export interface Settings {
  siteName: string;
  siteDescription: string;
  siteUrl: string;
  adminEmail: string;
  cookieDuration: number;
  emailNotifications: {
    signup: boolean;
    passwordReset: boolean;
    paymentConfirmation: boolean;
    courseEnrollment: boolean;
    courseCompletion: boolean;
    referralConversion: boolean;
  };
  referralSettings: {
    enabled: boolean;
    cookieDuration: number;
    defaultCommission: number;
    autoApproval: boolean;
  };
  paymentSettings: {
    currency: string;
    taxRate: number;
    paymentMethods: string[];
  };
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  parentId?: string;
  image?: string;
  status: 'Active' | 'Inactive';
  courseCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Faculty {
  id: string;
  name: string;
  email: string;
  title: string;
  department: string;
  specialization: string[];
  bio: string;
  image: string;
  qualifications: string[];
  experience: number;
  status: 'Active' | 'Inactive';
  social: {
    linkedin?: string;
    twitter?: string;
    website?: string;
  };
  coursesAssigned: number;
  rating: number;
  createdAt: string;
  updatedAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImage: string;
  author: {
    id: string;
    name: string;
    avatar: string;
  };
  category: string;
  tags: string[];
  status: 'Draft' | 'Published' | 'Archived';
  publishedAt?: string;
  views: number;
  likes: number;
  comments: number;
  seoTitle?: string;
  seoDescription?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Event {
  id: string;
  title: string;
  slug: string;
  description: string;
  content: string;
  featuredImage: string;
  startDate: string;
  endDate: string;
  startTime: string;
  endTime: string;
  venue: string;
  venueAddress: string;
  eventType: 'Online' | 'Offline' | 'Hybrid';
  capacity: number;
  registrations: number;
  price: number;
  currency: string;
  organizer: {
    name: string;
    email: string;
    phone: string;
  };
  speakers: {
    name: string;
    title: string;
    image: string;
  }[];
  status: 'Draft' | 'Published' | 'Cancelled' | 'Completed';
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Journal {
  id: string;
  title: string;
  slug: string;
  abstract: string;
  content: string;
  authors: {
    name: string;
    affiliation: string;
    email: string;
  }[];
  keywords: string[];
  category: string;
  volume: number;
  issue: number;
  pages: string;
  doi: string;
  publishedDate: string;
  pdfUrl: string;
  citations: number;
  downloads: number;
  status: 'Under Review' | 'Published' | 'Rejected';
  createdAt: string;
  updatedAt: string;
}

export interface Transaction {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  courseId?: number;
  courseName?: string;
  amount: number;
  currency: string;
  paymentMethod: string;
  transactionId: string;
  status: 'Pending' | 'Completed' | 'Failed' | 'Refunded';
  paymentGateway: string;
  gatewayResponse: any;
  createdAt: string;
  updatedAt: string;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  userId: string;
  userName: string;
  userEmail: string;
  items: {
    id: string;
    name: string;
    quantity: number;
    price: number;
  }[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  currency: string;
  status: 'Draft' | 'Sent' | 'Paid' | 'Overdue' | 'Cancelled';
  dueDate: string;
  paidDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SecurityLog {
  id: string;
  userId?: string;
  userName?: string;
  action: string;
  resource: string;
  ipAddress: string;
  userAgent: string;
  status: 'Success' | 'Failed' | 'Blocked';
  details: any;
  timestamp: string;
}

export interface Analytics {
  pageViews: {
    total: number;
    change: number;
    data: { date: string; views: number }[];
  };
  uniqueVisitors: {
    total: number;
    change: number;
    data: { date: string; visitors: number }[];
  };
  bounceRate: {
    rate: number;
    change: number;
  };
  avgSessionDuration: {
    duration: number;
    change: number;
  };
  topPages: {
    page: string;
    views: number;
    change: number;
  }[];
  trafficSources: {
    source: string;
    visitors: number;
    percentage: number;
  }[];
}

export interface DashboardStats {
  totalCourses: number;
  totalUsers: number;
  totalRevenue: number;
  totalReferrals: number;
  monthlyGrowth: {
    courses: number;
    users: number;
    revenue: number;
    referrals: number;
  };
}
import {
  Course,
  User,
  ReferralLink,
  Coupon,
  Settings,
  DashboardStats,
  Category,
  Faculty,
  BlogPost,
  Event,
  Journal,
  Transaction,
  Invoice,
  SecurityLog,
  Analytics,
} from "@/types/admin";

export const mockCourses: Course[] = [
  {
    id: 1,
    title: "Advanced Nursing Practice",
    subtitle: "Master Evidence-Based Healthcare Excellence",
    description:
      "Transform your nursing career with our comprehensive Advanced Nursing Practice program. This intensive course combines cutting-edge medical knowledge with practical skills, preparing you to excel in today's complex healthcare environment.",
    longDescription: `This comprehensive program is designed for registered nurses seeking to advance their clinical expertise and leadership capabilities. Through a blend of theoretical knowledge and hands-on practice, you'll master advanced assessment techniques, evidence-based interventions, and patient care strategies that define excellence in modern nursing.

Our curriculum is developed in partnership with leading healthcare institutions and reflects the latest industry standards and best practices. You'll learn from experienced practitioners who bring real-world insights to every lesson, ensuring you're prepared for the challenges and opportunities in advanced nursing roles.`,

    category: "Clinical",
    subcategory: "Leadership Development Program (LDP)",
    level: "Advanced",
    duration: "12 weeks",
    startDate: "2025-02-15",
    endDate: "2025-05-10",
    format: "Hybrid (Online + Clinical)",
    language: "English",

    instructor: {
      name: "Dr. Sarah Johnson",
      title: "Chief Nursing Officer",
      organization: "Aster Hospitals",
      image:
        "https://images.pexels.com/photos/5327656/pexels-photo-5327656.jpeg?auto=compress&cs=tinysrgb&w=200",
      bio: "Dr. Sarah Johnson brings over 20 years of clinical nursing experience and healthcare leadership to her teaching. She holds a PhD in Nursing Science and has published extensively on evidence-based practice and patient safety.",
      credentials: [
        "PhD in Nursing Science",
        "MSN, RN",
        "Certified Nurse Executive",
      ],
      social: {
        linkedin: "#",
        twitter: "#",
      },
    },

    additionalInstructors: [
      {
        name: "Prof. Michael Chen",
        title: "Director of Clinical Excellence",
        organization: "Dubai Health Authority",
        image:
          "https://images.pexels.com/photos/5452201/pexels-photo-5452201.jpeg?auto=compress&cs=tinysrgb&w=200",
      },
    ],

    partner: {
      name: "Aster Hospitals",
      logo: "https://images.pexels.com/photos/4021779/pexels-photo-4021779.jpeg?auto=compress&cs=tinysrgb&w=200",
      description:
        "Leading healthcare provider in the Middle East with over 30 years of excellence in patient care.",
      website: "https://asterhospitals.com",
    },

    pricing: {
      regions: {
        "Middle East": { currency: "AED", price: 4799, originalPrice: 5999 },
        India: { currency: "INR", price: 99999, originalPrice: 129999 },
        "US & Europe": { currency: "USD", price: 1299, originalPrice: 1599 },
        "SAARC & Africa": { currency: "USD", price: 999, originalPrice: 1299 },
        ROW: { currency: "USD", price: 1199, originalPrice: 1499 },
      },
    },

    stats: {
      rating: 4.9,
      reviews: 234,
      students: 2847,
      enrollments: 2847,
      completionRate: 94,
    },

    badges: ["Hot", "Popular", "Top 10", "Batch 15"],

    image:
      "https://images.pexels.com/photos/4021779/pexels-photo-4021779.jpeg?auto=compress&cs=tinysrgb&w=1200",

    curriculum: [
      {
        title: "Foundation of Advanced Practice",
        duration: "3 weeks",
        modules: [
          {
            title: "Advanced Health Assessment",
            duration: "1 week",
            topics: [
              "Comprehensive Physical Assessment Techniques",
              "Advanced Diagnostic Reasoning",
              "Health History and Documentation",
              "Cultural Competency in Assessment",
            ],
          },
          {
            title: "Evidence-Based Practice Fundamentals",
            duration: "1 week",
            topics: [
              "Research Methodology in Healthcare",
              "Critical Appraisal of Literature",
              "Implementation Science",
              "Quality Improvement Frameworks",
            ],
          },
        ],
      },
    ],

    features: [
      "Live interactive sessions with expert instructors",
      "Hands-on clinical simulations and case studies",
      "Access to digital library and research resources",
      "Peer collaboration and networking opportunities",
      "Personalized mentorship and career guidance",
      "Industry-recognized certification upon completion",
    ],

    requirements: [
      "Current RN license in good standing",
      "Minimum 2 years of clinical nursing experience",
      "Bachelor's degree in Nursing (BSN) preferred",
    ],

    outcomes: [
      "Master advanced clinical assessment and diagnostic skills",
      "Implement evidence-based practice in clinical settings",
      "Demonstrate leadership capabilities in healthcare teams",
    ],

    status: "Published",
    createdAt: "2024-12-01T10:00:00Z",
    updatedAt: "2024-12-15T14:30:00Z",
  },
];

export const mockUsers: User[] = [
  {
    id: "1",
    name: "John Smith",
    email: "john.smith@asterhealthacademy.com",
    role: "Admin",
    status: "Active",
    lastLogin: "2024-12-24T09:15:00Z",
    createdAt: "2024-01-15T10:00:00Z",
    avatar:
      "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100",
  },
  {
    id: "2",
    name: "Sarah Wilson",
    email: "sarah.wilson@asterhealthacademy.com",
    role: "Editor",
    status: "Active",
    lastLogin: "2024-12-23T16:45:00Z",
    createdAt: "2024-02-20T14:30:00Z",
    avatar:
      "https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=100",
  },
];

export const mockReferralLinks: ReferralLink[] = [
  {
    id: "1",
    userId: "1",
    courseId: 1,
    code: "REF_ADV_NURSING_001",
    url: "https://asterhealthacademy.com/courses/advanced-nursing-practice?ref=REF_ADV_NURSING_001",
    clicks: 245,
    conversions: 23,
    revenue: 29877,
    status: "Active",
    createdAt: "2024-11-01T10:00:00Z",
    expiresAt: "2025-02-01T23:59:59Z",
  },
];

export const mockCoupons: Coupon[] = [
  {
    id: "1",
    code: "WELCOME20",
    type: "percentage",
    value: 20,
    description: "Welcome discount for new users",
    minPurchase: 500,
    maxDiscount: 1000,
    usageLimit: 1000,
    usedCount: 234,
    validFrom: "2024-12-01T00:00:00Z",
    validTo: "2025-03-31T23:59:59Z",
    status: "Active",
    courses: [1],
  },
];

export const mockCategories: Category[] = [
  {
    id: "1",
    name: "Clinical Practice",
    slug: "clinical-practice",
    description: "Advanced clinical skills and evidence-based practice courses",
    image:
      "https://images.pexels.com/photos/4021779/pexels-photo-4021779.jpeg?auto=compress&cs=tinysrgb&w=400",
    status: "Active",
    courseCount: 15,
    createdAt: "2024-01-15T10:00:00Z",
    updatedAt: "2024-12-15T14:30:00Z",
  },
  {
    id: "2",
    name: "Healthcare Leadership",
    slug: "healthcare-leadership",
    description:
      "Leadership and management courses for healthcare professionals",
    image:
      "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=400",
    status: "Active",
    courseCount: 8,
    createdAt: "2024-02-10T10:00:00Z",
    updatedAt: "2024-12-10T14:30:00Z",
  },
];

export const mockFaculty: Faculty[] = [
  {
    id: "1",
    name: "Dr. Sarah Johnson",
    email: "sarah.johnson@asterhealthacademy.com",
    title: "Chief Nursing Officer",
    department: "Nursing",
    specialization: ["Critical Care", "Emergency Medicine", "Leadership"],
    bio: "Dr. Sarah Johnson brings over 20 years of clinical nursing experience and healthcare leadership to her teaching.",
    image:
      "https://images.pexels.com/photos/5327656/pexels-photo-5327656.jpeg?auto=compress&cs=tinysrgb&w=200",
    qualifications: [
      "PhD in Nursing Science",
      "MSN, RN",
      "Certified Nurse Executive",
    ],
    experience: 20,
    status: "Active",
    social: {
      linkedin: "https://linkedin.com/in/sarah-johnson",
      twitter: "https://twitter.com/sarahjohnson",
    },
    coursesAssigned: 5,
    rating: 4.9,
    createdAt: "2024-01-15T10:00:00Z",
    updatedAt: "2024-12-15T14:30:00Z",
  },
];

export const mockBlogPosts: BlogPost[] = [
  {
    id: "1",
    title: "The Future of Healthcare Education",
    slug: "future-of-healthcare-education",
    excerpt:
      "Exploring how technology and innovation are transforming medical education.",
    content: "Full blog post content here...",
    featuredImage:
      "https://images.pexels.com/photos/4021779/pexels-photo-4021779.jpeg?auto=compress&cs=tinysrgb&w=800",
    author: {
      id: "1",
      name: "Dr. Sarah Johnson",
      avatar:
        "https://images.pexels.com/photos/5327656/pexels-photo-5327656.jpeg?auto=compress&cs=tinysrgb&w=100",
    },
    category: "Education",
    tags: ["Healthcare", "Technology", "Innovation"],
    status: "Published",
    publishedAt: "2024-12-20T10:00:00Z",
    views: 1250,
    likes: 89,
    comments: 23,
    createdAt: "2024-12-18T10:00:00Z",
    updatedAt: "2024-12-20T10:00:00Z",
  },
];

export const mockEvents: Event[] = [
  {
    id: "1",
    title: "Healthcare Innovation Summit 2025",
    slug: "healthcare-innovation-summit-2025",
    description:
      "Join leading healthcare professionals for a day of innovation and networking.",
    content: "Full event description and agenda...",
    featuredImage:
      "https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800",
    startDate: "2025-03-15",
    endDate: "2025-03-15",
    startTime: "09:00",
    endTime: "17:00",
    venue: "Dubai World Trade Centre",
    venueAddress: "Sheikh Zayed Road, Dubai, UAE",
    eventType: "Offline",
    capacity: 500,
    registrations: 234,
    price: 299,
    currency: "USD",
    organizer: {
      name: "Aster Health Academy",
      email: "events@asterhealthacademy.com",
      phone: "+971-4-123-4567",
    },
    speakers: [
      {
        name: "Dr. Sarah Johnson",
        title: "Chief Nursing Officer",
        image:
          "https://images.pexels.com/photos/5327656/pexels-photo-5327656.jpeg?auto=compress&cs=tinysrgb&w=200",
      },
    ],
    status: "Published",
    tags: ["Innovation", "Healthcare", "Networking"],
    createdAt: "2024-12-01T10:00:00Z",
    updatedAt: "2024-12-15T14:30:00Z",
  },
];

export const mockJournals: Journal[] = [
  {
    id: "1",
    title: "Evidence-Based Practice in Modern Nursing",
    slug: "evidence-based-practice-modern-nursing",
    abstract:
      "This study examines the implementation of evidence-based practice in contemporary nursing environments.",
    content: "Full journal article content...",
    authors: [
      {
        name: "Dr. Sarah Johnson",
        affiliation: "Aster Health Academy",
        email: "sarah.johnson@asterhealthacademy.com",
      },
    ],
    keywords: ["Evidence-based practice", "Nursing", "Healthcare quality"],
    category: "Nursing Research",
    volume: 15,
    issue: 3,
    pages: "45-62",
    doi: "10.1234/aha.2024.15.3.45",
    publishedDate: "2024-12-15",
    pdfUrl: "/journals/evidence-based-practice-2024.pdf",
    citations: 23,
    downloads: 456,
    status: "Published",
    createdAt: "2024-11-01T10:00:00Z",
    updatedAt: "2024-12-15T14:30:00Z",
  },
];

export const mockTransactions: Transaction[] = [
  {
    id: "1",
    userId: "1",
    userName: "John Smith",
    userEmail: "john.smith@example.com",
    courseId: 1,
    courseName: "Advanced Nursing Practice",
    amount: 1299,
    currency: "USD",
    paymentMethod: "Credit Card",
    transactionId: "TXN_001234567",
    status: "Completed",
    paymentGateway: "Stripe",
    gatewayResponse: { charge_id: "ch_1234567890" },
    createdAt: "2024-12-20T10:00:00Z",
    updatedAt: "2024-12-20T10:00:00Z",
  },
];

export const mockInvoices: Invoice[] = [
  {
    id: "1",
    invoiceNumber: "INV-2024-001",
    userId: "1",
    userName: "John Smith",
    userEmail: "john.smith@example.com",
    items: [
      {
        id: "1",
        name: "Advanced Nursing Practice",
        quantity: 1,
        price: 1299,
      },
    ],
    subtotal: 1299,
    tax: 65,
    discount: 0,
    total: 1364,
    currency: "USD",
    status: "Paid",
    dueDate: "2024-12-30",
    paidDate: "2024-12-20",
    createdAt: "2024-12-15T10:00:00Z",
    updatedAt: "2024-12-20T10:00:00Z",
  },
];

export const mockSecurityLogs: SecurityLog[] = [
  {
    id: "1",
    userId: "1",
    userName: "John Smith",
    action: "Login",
    resource: "Admin Panel",
    ipAddress: "192.168.1.100",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    status: "Success",
    details: { loginMethod: "email" },
    timestamp: "2024-12-24T09:15:00Z",
  },
];

export const mockAnalytics: Analytics = {
  pageViews: {
    total: 125430,
    change: 12.5,
    data: [
      { date: "2024-12-18", views: 1250 },
      { date: "2024-12-19", views: 1340 },
      { date: "2024-12-20", views: 1420 },
      { date: "2024-12-21", views: 1380 },
      { date: "2024-12-22", views: 1560 },
      { date: "2024-12-23", views: 1680 },
      { date: "2024-12-24", views: 1720 },
    ],
  },
  uniqueVisitors: {
    total: 45230,
    change: 8.3,
    data: [
      { date: "2024-12-18", visitors: 450 },
      { date: "2024-12-19", visitors: 480 },
      { date: "2024-12-20", visitors: 520 },
      { date: "2024-12-21", visitors: 510 },
      { date: "2024-12-22", visitors: 580 },
      { date: "2024-12-23", visitors: 620 },
      { date: "2024-12-24", visitors: 640 },
    ],
  },
  bounceRate: {
    rate: 32.5,
    change: -2.1,
  },
  avgSessionDuration: {
    duration: 245,
    change: 5.8,
  },
  topPages: [
    { page: "/courses", views: 15420, change: 8.2 },
    { page: "/about", views: 12340, change: 5.1 },
    { page: "/blog", views: 9870, change: 12.3 },
  ],
  trafficSources: [
    { source: "Organic Search", visitors: 18500, percentage: 45.2 },
    { source: "Direct", visitors: 12300, percentage: 30.1 },
    { source: "Social Media", visitors: 6200, percentage: 15.2 },
    { source: "Referral", visitors: 3900, percentage: 9.5 },
  ],
};

export const mockSettings: Settings = {
  siteName: "Aster Health Academy",
  siteDescription: "Leading healthcare education provider in the Middle East",
  siteUrl: "https://asterhealthacademy.com",
  adminEmail: "admin@asterhealthacademy.com",
  cookieDuration: 90,
  emailNotifications: {
    signup: true,
    passwordReset: true,
    paymentConfirmation: true,
    courseEnrollment: true,
    courseCompletion: true,
    referralConversion: true,
  },
  referralSettings: {
    enabled: true,
    cookieDuration: 90,
    defaultCommission: 10,
    autoApproval: false,
  },
  paymentSettings: {
    currency: "USD",
    taxRate: 5,
    paymentMethods: ["Credit Card", "PayPal", "Bank Transfer"],
  },
};

export const mockDashboardStats: DashboardStats = {
  totalCourses: 45,
  totalUsers: 12847,
  totalRevenue: 2847563,
  totalReferrals: 1234,
  monthlyGrowth: {
    courses: 12.5,
    users: 28.3,
    revenue: 15.7,
    referrals: 42.1,
  },
};

import Joi from 'joi';
import { Request, Response, NextFunction } from 'express';
import { AppError } from './AppError';

export const validate = (schema: Joi.ObjectSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const { error } = schema.validate(req.body);
    if (error) {
      const message = error.details.map(detail => detail.message).join(', ');
      return next(new AppError(message, 400));
    }
    next();
  };
};

// Common validation schemas
export const schemas = {
  // User schemas
  createUser: Joi.object({
    name: Joi.string().min(2).max(100).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
    role: Joi.string().valid('ADMIN', 'EDITOR', 'LEARNER').default('LEARNER'),
  }),

  updateUser: Joi.object({
    name: Joi.string().min(2).max(100),
    email: Joi.string().email(),
    role: Joi.string().valid('ADMIN', 'EDITOR', 'LEARNER'),
    status: Joi.string().valid('ACTIVE', 'INACTIVE', 'SUSPENDED'),
  }),

  // Course schemas
  createCourse: Joi.object({
    title: Joi.string().min(3).max(200).required(),
    subtitle: Joi.string().max(300),
    description: Joi.string().required(),
    longDescription: Joi.string(),
    category: Joi.string().required(),
    subcategory: Joi.string(),
    level: Joi.string().valid('BEGINNER', 'INTERMEDIATE', 'ADVANCED').required(),
    duration: Joi.string().required(),
    startDate: Joi.date().required(),
    endDate: Joi.date().greater(Joi.ref('startDate')).required(),
    format: Joi.string().required(),
    language: Joi.string().default('English'),
    categoryId: Joi.string().required(),
    instructorId: Joi.string().required(),
    partnerId: Joi.string(),
    pricing: Joi.object().required(),
    features: Joi.array().items(Joi.string()),
    requirements: Joi.array().items(Joi.string()),
    outcomes: Joi.array().items(Joi.string()),
  }),

  // Category schemas
  createCategory: Joi.object({
    name: Joi.string().min(2).max(100).required(),
    description: Joi.string(),
    parentId: Joi.string(),
  }),

  // Faculty schemas
  createFaculty: Joi.object({
    name: Joi.string().min(2).max(100).required(),
    email: Joi.string().email().required(),
    title: Joi.string().required(),
    department: Joi.string().required(),
    specialization: Joi.array().items(Joi.string()).required(),
    bio: Joi.string(),
    qualifications: Joi.array().items(Joi.string()),
    experience: Joi.number().min(0).default(0),
  }),

  // Partner schemas
  createPartner: Joi.object({
    name: Joi.string().min(2).max(200).required(),
    description: Joi.string(),
    website: Joi.string().uri(),
    type: Joi.string().valid('HOSPITAL', 'UNIVERSITY', 'RESEARCH_INSTITUTE', 'GOVERNMENT', 'NGO').required(),
    location: Joi.string(),
    specializations: Joi.array().items(Joi.string()),
    contactPerson: Joi.object(),
  }),

  // Coupon schemas
  createCoupon: Joi.object({
    code: Joi.string().min(3).max(50).required(),
    type: Joi.string().valid('PERCENTAGE', 'FIXED').required(),
    value: Joi.number().positive().required(),
    description: Joi.string(),
    minPurchase: Joi.number().positive(),
    maxDiscount: Joi.number().positive(),
    usageLimit: Joi.number().positive(),
    validFrom: Joi.date().required(),
    validTo: Joi.date().greater(Joi.ref('validFrom')).required(),
    courses: Joi.array().items(Joi.number()),
  }),

  // Blog schemas
  createBlogPost: Joi.object({
    title: Joi.string().min(3).max(200).required(),
    excerpt: Joi.string().max(500),
    content: Joi.string().required(),
    category: Joi.string().required(),
    tags: Joi.array().items(Joi.string()),
    seoTitle: Joi.string().max(60),
    seoDescription: Joi.string().max(160),
  }),

  // Event schemas
  createEvent: Joi.object({
    title: Joi.string().min(3).max(200).required(),
    description: Joi.string(),
    content: Joi.string(),
    startDate: Joi.date().required(),
    endDate: Joi.date().greater(Joi.ref('startDate')).required(),
    startTime: Joi.string().required(),
    endTime: Joi.string().required(),
    venue: Joi.string().required(),
    venueAddress: Joi.string(),
    eventType: Joi.string().valid('ONLINE', 'OFFLINE', 'HYBRID').required(),
    capacity: Joi.number().positive().required(),
    price: Joi.number().min(0).default(0),
    currency: Joi.string().default('USD'),
    organizer: Joi.object(),
    speakers: Joi.array(),
    tags: Joi.array().items(Joi.string()),
  }),

  // Auth schemas
  login: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
  }),

  register: Joi.object({
    name: Joi.string().min(2).max(100).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
  }),

  changePassword: Joi.object({
    currentPassword: Joi.string().required(),
    newPassword: Joi.string().min(6).required(),
  }),

  forgotPassword: Joi.object({
    email: Joi.string().email().required(),
  }),

  resetPassword: Joi.object({
    token: Joi.string().required(),
    password: Joi.string().min(6).required(),
  }),
};
import { Request, Response, NextFunction } from 'express';
import { prisma } from '@/config/database';
import { AppError } from '@/utils/AppError';
import { AuthRequest } from '@/middleware/auth';
import { cache } from '@/config/redis';
import { logger } from '@/utils/logger';

export const getCourses = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const {
      page = 1,
      limit = 10,
      search,
      category,
      level,
      status,
      featured,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    const skip = (Number(page) - 1) * Number(limit);
    const take = Number(limit);

    // Build where clause
    const where: any = {};

    if (search) {
      where.OR = [
        { title: { contains: search as string, mode: 'insensitive' } },
        { description: { contains: search as string, mode: 'insensitive' } },
        { category: { contains: search as string, mode: 'insensitive' } },
      ];
    }

    if (category) where.category = category;
    if (level) where.level = level;
    if (status) where.status = status;
    if (featured !== undefined) where.featured = featured === 'true';

    // Check cache
    const cacheKey = `courses:${JSON.stringify({ where, skip, take, sortBy, sortOrder })}`;
    const cachedData = await cache.get(cacheKey);

    if (cachedData) {
      return res.json({
        success: true,
        data: cachedData,
      });
    }

    // Get courses with relations
    const [courses, total] = await Promise.all([
      prisma.course.findMany({
        where,
        skip,
        take,
        orderBy: { [sortBy as string]: sortOrder },
        include: {
          categoryRel: true,
          instructor: {
            select: {
              id: true,
              name: true,
              title: true,
              image: true,
            },
          },
          partner: {
            select: {
              id: true,
              name: true,
              logo: true,
            },
          },
          enrollments: {
            select: { id: true },
          },
          _count: {
            select: {
              enrollments: true,
              referralLinks: true,
            },
          },
        },
      }),
      prisma.course.count({ where }),
    ]);

    const result = {
      courses,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit)),
      },
    };

    // Cache the result
    await cache.set(cacheKey, result, 300); // 5 minutes

    res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const getCourse = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    // Check cache
    const cacheKey = `course:${id}`;
    const cachedCourse = await cache.get(cacheKey);

    if (cachedCourse) {
      return res.json({
        success: true,
        data: { course: cachedCourse },
      });
    }

    const course = await prisma.course.findUnique({
      where: { id: parseInt(id) },
      include: {
        categoryRel: true,
        instructor: true,
        partner: true,
        enrollments: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
                avatar: true,
              },
            },
          },
        },
        referralLinks: {
          where: { status: 'ACTIVE' },
          select: {
            id: true,
            code: true,
            clicks: true,
            conversions: true,
          },
        },
        _count: {
          select: {
            enrollments: true,
            referralLinks: true,
          },
        },
      },
    });

    if (!course) {
      return next(new AppError('Course not found', 404));
    }

    // Cache the result
    await cache.set(cacheKey, course, 600); // 10 minutes

    res.json({
      success: true,
      data: { course },
    });
  } catch (error) {
    next(error);
  }
};

export const createCourse = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const courseData = req.body;

    // Generate slug from title
    const slug = courseData.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    // Check if slug already exists
    const existingCourse = await prisma.course.findUnique({
      where: { slug },
    });

    if (existingCourse) {
      return next(new AppError('Course with this title already exists', 400));
    }

    const course = await prisma.course.create({
      data: {
        ...courseData,
        slug,
      },
      include: {
        categoryRel: true,
        instructor: true,
        partner: true,
      },
    });

    // Clear cache
    await cache.del('courses:*');

    logger.info(`Course created: ${course.title} by ${req.user!.email}`);

    res.status(201).json({
      success: true,
      data: { course },
    });
  } catch (error) {
    next(error);
  }
};

export const updateCourse = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // Check if course exists
    const existingCourse = await prisma.course.findUnique({
      where: { id: parseInt(id) },
    });

    if (!existingCourse) {
      return next(new AppError('Course not found', 404));
    }

    // Update slug if title is changed
    if (updateData.title && updateData.title !== existingCourse.title) {
      const newSlug = updateData.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

      // Check if new slug already exists
      const slugExists = await prisma.course.findFirst({
        where: {
          slug: newSlug,
          id: { not: parseInt(id) },
        },
      });

      if (slugExists) {
        return next(new AppError('Course with this title already exists', 400));
      }

      updateData.slug = newSlug;
    }

    const course = await prisma.course.update({
      where: { id: parseInt(id) },
      data: updateData,
      include: {
        categoryRel: true,
        instructor: true,
        partner: true,
      },
    });

    // Clear cache
    await cache.del(`course:${id}`);
    await cache.del('courses:*');

    logger.info(`Course updated: ${course.title} by ${req.user!.email}`);

    res.json({
      success: true,
      data: { course },
    });
  } catch (error) {
    next(error);
  }
};

export const deleteCourse = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    // Check if course exists
    const course = await prisma.course.findUnique({
      where: { id: parseInt(id) },
      include: {
        enrollments: true,
        referralLinks: true,
      },
    });

    if (!course) {
      return next(new AppError('Course not found', 404));
    }

    // Check if course has enrollments
    if (course.enrollments.length > 0) {
      return next(new AppError('Cannot delete course with active enrollments', 400));
    }

    // Delete related data first
    await prisma.$transaction([
      // Delete referral links
      prisma.referralLink.deleteMany({
        where: { courseId: parseInt(id) },
      }),
      // Delete coupon courses
      prisma.couponCourse.deleteMany({
        where: { courseId: parseInt(id) },
      }),
      // Delete the course
      prisma.course.delete({
        where: { id: parseInt(id) },
      }),
    ]);

    // Clear cache
    await cache.del(`course:${id}`);
    await cache.del('courses:*');

    logger.info(`Course deleted: ${course.title} by ${req.user!.email}`);

    res.json({
      success: true,
      message: 'Course deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const getCourseStats = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    const stats = await prisma.course.findUnique({
      where: { id: parseInt(id) },
      select: {
        id: true,
        title: true,
        _count: {
          select: {
            enrollments: true,
            referralLinks: true,
          },
        },
        enrollments: {
          select: {
            status: true,
            progress: true,
            createdAt: true,
          },
        },
        referralLinks: {
          select: {
            clicks: true,
            conversions: true,
            revenue: true,
          },
        },
      },
    });

    if (!stats) {
      return next(new AppError('Course not found', 404));
    }

    // Calculate additional stats
    const totalEnrollments = stats._count.enrollments;
    const completedEnrollments = stats.enrollments.filter(e => e.status === 'COMPLETED').length;
    const completionRate = totalEnrollments > 0 ? (completedEnrollments / totalEnrollments) * 100 : 0;
    
    const totalClicks = stats.referralLinks.reduce((sum, link) => sum + link.clicks, 0);
    const totalConversions = stats.referralLinks.reduce((sum, link) => sum + link.conversions, 0);
    const totalRevenue = stats.referralLinks.reduce((sum, link) => sum + link.revenue, 0);

    const result = {
      courseId: stats.id,
      title: stats.title,
      enrollments: {
        total: totalEnrollments,
        completed: completedEnrollments,
        completionRate: Math.round(completionRate * 100) / 100,
      },
      referrals: {
        totalLinks: stats._count.referralLinks,
        totalClicks,
        totalConversions,
        totalRevenue,
        conversionRate: totalClicks > 0 ? Math.round((totalConversions / totalClicks) * 10000) / 100 : 0,
      },
    };

    res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const enrollInCourse = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const userId = req.user!.id;

    // Check if course exists and is published
    const course = await prisma.course.findUnique({
      where: { id: parseInt(id) },
    });

    if (!course) {
      return next(new AppError('Course not found', 404));
    }

    if (course.status !== 'PUBLISHED') {
      return next(new AppError('Course is not available for enrollment', 400));
    }

    // Check if user is already enrolled
    const existingEnrollment = await prisma.courseEnrollment.findUnique({
      where: {
        userId_courseId: {
          userId,
          courseId: parseInt(id),
        },
      },
    });

    if (existingEnrollment) {
      return next(new AppError('Already enrolled in this course', 400));
    }

    // Create enrollment
    const enrollment = await prisma.courseEnrollment.create({
      data: {
        userId,
        courseId: parseInt(id),
      },
      include: {
        course: {
          select: {
            id: true,
            title: true,
            image: true,
          },
        },
      },
    });

    logger.info(`User enrolled in course: ${req.user!.email} -> ${course.title}`);

    res.status(201).json({
      success: true,
      data: { enrollment },
    });
  } catch (error) {
    next(error);
  }
};
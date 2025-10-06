"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  Share2,
  Ticket,
  CreditCard,
  Settings,
  ChevronLeft,
  ChevronRight,
  FileText,
  Calendar,
  Shield,
  BarChart3,
  Menu,
  Building2,
  UserCheck,
} from "lucide-react";

const menuItems = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    href: "/admin",
    children: [],
  },
  {
    title: "Courses",
    icon: BookOpen,
    href: "/admin/courses",
    children: [
      { title: "All Courses", href: "/admin/courses" },
      { title: "Categories", href: "/admin/courses/categories" },
      { title: "Instructors", href: "/admin/courses/instructors" },
    ],
  },
  {
    title: "Users",
    icon: Users,
    href: "/admin/users",
    children: [
      { title: "All Users", href: "/admin/users" },
      { title: "Roles & Permissions", href: "/admin/users/roles" },
    ],
  },
  {
    title: "Affiliates & Referrals",
    icon: Share2,
    href: "/admin/affiliates",
    children: [
      { title: "Referral Links", href: "/admin/affiliates/links" },
      { title: "Performance", href: "/admin/affiliates/performance" },
      { title: "Commissions", href: "/admin/affiliates/commissions" },
    ],
  },
  {
    title: "Coupons",
    icon: Ticket,
    href: "/admin/coupons",
    children: [],
  },
  {
    title: "Payments",
    icon: CreditCard,
    href: "/admin/payments",
    children: [
      { title: "Transactions", href: "/admin/payments/transactions" },
      { title: "Invoices", href: "/admin/payments/invoices" },
    ],
  },
  {
    title: "Content",
    icon: FileText,
    href: "/admin/content",
    children: [
      { title: "Blog Posts", href: "/admin/content/blog" },
      { title: "Events", href: "/admin/content/events" },
      { title: "Journals", href: "/admin/content/journals" },
    ],
  },
  {
    title: "Partners",
    icon: Building2,
    href: "/admin/partners",
    children: [],
  },
  {
    title: "Faculty",
    icon: UserCheck,
    href: "/admin/faculty",
    children: [],
  },
  {
    title: "Analytics",
    icon: BarChart3,
    href: "/admin/analytics",
    children: [],
  },
  {
    title: "Security",
    icon: Shield,
    href: "/admin/security",
    children: [],
  },
  {
    title: "Settings",
    icon: Settings,
    href: "/admin/settings",
    children: [
      { title: "General", href: "/admin/settings/general" },
      { title: "Email", href: "/admin/settings/email" },
      { title: "Referrals", href: "/admin/settings/referrals" },
    ],
  },
];

interface SidebarProps {
  collapsed?: boolean;
  onCollapse?: (collapsed: boolean) => void;
  className?: string;
}

export function Sidebar({
  collapsed = false,
  onCollapse,
  className,
}: SidebarProps) {
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const pathname = usePathname();

  // Auto-expand parent items when their children are active
  useEffect(() => {
    const newExpandedItems: string[] = [];
    menuItems.forEach((item) => {
      if (item.children.some((child) => pathname.startsWith(child.href))) {
        newExpandedItems.push(item.href);
      }
    });
    setExpandedItems(newExpandedItems);
  }, [pathname]);

  const toggleExpanded = (href: string) => {
    if (collapsed) return;
    setExpandedItems((prev) =>
      prev.includes(href)
        ? prev.filter((item) => item !== href)
        : [...prev, href]
    );
  };

  const isActive = (href: string) => {
    if (href === "/admin") {
      return pathname === href;
    }
    return pathname.startsWith(href);
  };

  return (
    <motion.div
      initial={false}
      animate={{
        width: collapsed ? 80 : 280,
      }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className={cn(
        "fixed left-0 top-0 h-screen bg-white border-r border-gray-200 z-50 flex flex-col",
        className
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <AnimatePresence mode="wait">
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="flex items-center space-x-3"
            >
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-sm font-bold">AHA</span>
              </div>
              <div>
                <h1 className="text-sm font-semibold text-gray-900">
                  Aster Health
                </h1>
                <p className="text-xs text-gray-500">Academy Admin</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={() => onCollapse?.(!collapsed)}
          className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
        >
          {collapsed ? (
            <ChevronRight className="w-4 h-4 text-gray-600" />
          ) : (
            <ChevronLeft className="w-4 h-4 text-gray-600" />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        <div className="space-y-1">
          {menuItems.map((item) => (
            <div key={item.href}>
              <div className="block">
                <motion.div
                  whileHover={{ x: collapsed ? 0 : 4 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() =>
                    item.children.length > 0 ? toggleExpanded(item.href) : null
                  }
                  className={cn(
                    "flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group cursor-pointer",
                    isActive(item.href) &&
                      !item.children.some((child) => isActive(child.href))
                      ? "bg-blue-50 text-blue-700 border-r-2 border-blue-600"
                      : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                  )}
                >
                  <Link href={item.href} className="flex items-center flex-1">
                    <item.icon
                      className={cn(
                        "w-5 h-5 transition-colors",
                        isActive(item.href)
                          ? "text-blue-600"
                          : "text-gray-500 group-hover:text-gray-700"
                      )}
                    />

                    <AnimatePresence mode="wait">
                      {!collapsed && (
                        <motion.span
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          transition={{ duration: 0.2 }}
                          className="ml-3 flex-1"
                        >
                          {item.title}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </Link>

                  {!collapsed && item.children.length > 0 && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleExpanded(item.href);
                      }}
                    >
                      <ChevronRight
                        className={cn(
                          "w-4 h-4 transition-transform duration-200",
                          expandedItems.includes(item.href) && "rotate-90"
                        )}
                      />
                    </button>
                  )}
                </motion.div>
              </div>

              {/* Submenu */}
              <AnimatePresence>
                {!collapsed &&
                  item.children.length > 0 &&
                  expandedItems.includes(item.href) && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="ml-8 mt-1 space-y-1 overflow-hidden"
                    >
                      {item.children.map((child) => (
                        <Link key={child.href} href={child.href}>
                          <motion.div
                            whileHover={{ x: 2 }}
                            className={cn(
                              "flex items-center px-3 py-2 rounded-md text-sm transition-colors",
                              isActive(child.href)
                                ? "bg-blue-50 text-blue-700"
                                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                            )}
                          >
                            {child.title}
                          </motion.div>
                        </Link>
                      ))}
                    </motion.div>
                  )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </nav>
    </motion.div>
  );
}

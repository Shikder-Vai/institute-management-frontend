import React from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useAuth } from "../../hooks/useAuth";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  UserCheck,
  BookOpen,
  Calendar,
  ClipboardCheck,
  FileText,
  DollarSign,
  MessageSquare,
  Settings,
  BarChart3,
  UserPlus,
  School,
  Clock,
  Award,
  CreditCard,
  Bell,
} from "lucide-react";

const Sidebar = ({ isOpen, onClose }) => {
  const { user } = useAuth();
  const location = useLocation();

  const getNavigationItems = () => {
    const baseItems = [
      {
        title: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
        roles: ["admin", "teacher", "student", "parent"],
      },
    ];

    const adminItems = [
      {
        title: "User Management",
        href: "/admin/users",
        icon: Users,
        roles: ["admin"],
      },
      {
        title: "Students",
        href: "/students",
        icon: GraduationCap,
        roles: ["admin"],
      },
      {
        title: "Teachers",
        href: "/teachers",
        icon: UserCheck,
        roles: ["admin"],
      },
      {
        title: "Courses",
        href: "/courses",
        icon: BookOpen,
        roles: ["admin"],
      },
      {
        title: "Timetables",
        href: "/timetable",
        icon: Calendar,
        roles: ["admin"],
      },
      {
        title: "Attendance",
        href: "/attendance",
        icon: ClipboardCheck,
        roles: ["admin"],
      },
      {
        title: "Examinations",
        href: "/examinations",
        icon: FileText,
        roles: ["admin"],
      },
      {
        title: "Fee Management",
        href: "/fees",
        icon: DollarSign,
        roles: ["admin"],
      },
      {
        title: "Communications",
        href: "/communication",
        icon: MessageSquare,
        roles: ["admin"],
      },
      {
        title: "Reports & Analytics",
        href: "/admin/reports",
        icon: BarChart3,
        roles: ["admin"],
      },
    ];

    const teacherItems = [
      {
        title: "My Classes",
        href: "/teacher/classes",
        icon: School,
        roles: ["teacher"],
      },
      {
        title: "My Students",
        href: "/teacher/students",
        icon: GraduationCap,
        roles: ["teacher"],
      },
      {
        title: "Attendance",
        href: "/teacher/attendance",
        icon: ClipboardCheck,
        roles: ["teacher"],
      },
      {
        title: "Timetable",
        href: "/teacher/timetable",
        icon: Clock,
        roles: ["teacher"],
      },
      {
        title: "Grades",
        href: "/teacher/grades",
        icon: Award,
        roles: ["teacher"],
      },
      {
        title: "Messages",
        href: "/teacher/messages",
        icon: MessageSquare,
        roles: ["teacher"],
      },
    ];

    const studentItems = [
      {
        title: "My Courses",
        href: "/student/courses",
        icon: BookOpen,
        roles: ["student"],
      },
      {
        title: "Timetable",
        href: "/student/timetable",
        icon: Clock,
        roles: ["student"],
      },
      {
        title: "Attendance",
        href: "/student/attendance",
        icon: ClipboardCheck,
        roles: ["student"],
      },
      {
        title: "Grades",
        href: "/student/grades",
        icon: Award,
        roles: ["student"],
      },
      {
        title: "Fees",
        href: "/student/fees",
        icon: CreditCard,
        roles: ["student"],
      },
      {
        title: "Messages",
        href: "/student/messages",
        icon: MessageSquare,
        roles: ["student"],
      },
    ];

    const parentItems = [
      {
        title: "My Children",
        href: "/parent/children",
        icon: GraduationCap,
        roles: ["parent"],
      },
      {
        title: "Attendance",
        href: "/parent/attendance",
        icon: ClipboardCheck,
        roles: ["parent"],
      },
      {
        title: "Grades",
        href: "/parent/grades",
        icon: Award,
        roles: ["parent"],
      },
      {
        title: "Fees",
        href: "/parent/fees",
        icon: CreditCard,
        roles: ["parent"],
      },
      {
        title: "Messages",
        href: "/parent/messages",
        icon: MessageSquare,
        roles: ["parent"],
      },
      {
        title: "Announcements",
        href: "/parent/announcements",
        icon: Bell,
        roles: ["parent"],
      },
    ];

    const settingsItems = [
      {
        title: "Settings",
        href: "/settings",
        icon: Settings,
        roles: ["admin", "teacher", "student", "parent"],
      },
    ];

    let allItems = [...baseItems];

    if (user?.role === "admin") {
      allItems = [...allItems, ...adminItems];
    } else if (user?.role === "teacher") {
      allItems = [...allItems, ...teacherItems];
    } else if (user?.role === "student") {
      allItems = [...allItems, ...studentItems];
    } else if (user?.role === "parent") {
      allItems = [...allItems, ...parentItems];
    }

    allItems = [...allItems, ...settingsItems];

    return allItems.filter((item) => item.roles.includes(user?.role));
  };

  const navigationItems = getNavigationItems();

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={cn(
          "fixed top-0 left-0 z-50 h-full w-64 bg-white border-r border-gray-200 transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:inset-0",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Navigation</h2>
            <button
              onClick={onClose}
              className="lg:hidden p-1 rounded-md hover:bg-gray-100"
            >
              ×
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4">
            <ul className="space-y-2">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.href;

                return (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      onClick={onClose}
                      className={cn(
                        "flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                        isActive
                          ? "bg-blue-100 text-blue-700"
                          : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                      )}
                    >
                      <Icon className="h-5 w-5" />
                      <span>{item.title}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-gray-200">
            <div className="text-xs text-gray-500 text-center">
              Institute Management System v1.0
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;

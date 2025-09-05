import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Users,
  BookOpen,
  Calendar,
  ClipboardCheck,
  Clock,
  Award,
  MessageSquare,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  FileText,
  Bell
} from 'lucide-react';

const TeacherDashboard = () => {
  const [teacherStats, setTeacherStats] = useState({
    totalStudents: 120,
    totalClasses: 6,
    todayClasses: 4,
    pendingGrades: 15,
    attendanceRate: 88.5,
    completedLessons: 45,
    totalLessons: 60
  });

  const [todaySchedule, setTodaySchedule] = useState([
    {
      id: 1,
      subject: 'Mathematics',
      class: 'Grade 10-A',
      time: '09:00 - 10:00',
      room: 'Room 101',
      status: 'completed'
    },
    {
      id: 2,
      subject: 'Physics',
      class: 'Grade 11-B',
      time: '10:30 - 11:30',
      room: 'Lab 201',
      status: 'current'
    },
    {
      id: 3,
      subject: 'Mathematics',
      class: 'Grade 9-C',
      time: '13:00 - 14:00',
      room: 'Room 101',
      status: 'upcoming'
    },
    {
      id: 4,
      subject: 'Physics',
      class: 'Grade 12-A',
      time: '14:30 - 15:30',
      room: 'Lab 201',
      status: 'upcoming'
    }
  ]);

  const [recentActivities, setRecentActivities] = useState([
    {
      id: 1,
      type: 'attendance',
      message: 'Attendance marked for Grade 10-A Mathematics',
      time: '30 minutes ago',
      status: 'success'
    },
    {
      id: 2,
      type: 'grade',
      message: 'Grades submitted for Physics Quiz - Grade 11-B',
      time: '2 hours ago',
      status: 'success'
    },
    {
      id: 3,
      type: 'message',
      message: 'New message from parent of John Smith',
      time: '4 hours ago',
      status: 'info'
    },
    {
      id: 4,
      type: 'assignment',
      message: 'Assignment deadline reminder for Grade 9-C',
      time: '1 day ago',
      status: 'warning'
    }
  ]);

  const [upcomingTasks, setUpcomingTasks] = useState([
    {
      id: 1,
      task: 'Grade Physics Lab Reports',
      dueDate: 'Today',
      priority: 'high',
      class: 'Grade 11-B'
    },
    {
      id: 2,
      task: 'Prepare Math Quiz Questions',
      dueDate: 'Tomorrow',
      priority: 'medium',
      class: 'Grade 10-A'
    },
    {
      id: 3,
      task: 'Parent-Teacher Meeting Prep',
      dueDate: 'Sept 15',
      priority: 'low',
      class: 'All Classes'
    }
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'current':
        return 'bg-blue-100 text-blue-800';
      case 'upcoming':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'attendance':
        return <ClipboardCheck className="h-4 w-4 text-green-500" />;
      case 'grade':
        return <Award className="h-4 w-4 text-blue-500" />;
      case 'message':
        return <MessageSquare className="h-4 w-4 text-purple-500" />;
      case 'assignment':
        return <FileText className="h-4 w-4 text-orange-500" />;
      default:
        return <Bell className="h-4 w-4 text-gray-500" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Teacher Dashboard</h1>
          <p className="text-gray-600 mt-1">Good morning! Ready for another productive day?</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline">
            <ClipboardCheck className="mr-2 h-4 w-4" />
            Mark Attendance
          </Button>
          <Button>
            <Award className="mr-2 h-4 w-4" />
            Enter Grades
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">My Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{teacherStats.totalStudents}</div>
            <p className="text-xs text-muted-foreground">
              Across {teacherStats.totalClasses} classes
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Classes</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{teacherStats.todayClasses}</div>
            <p className="text-xs text-muted-foreground">
              2 completed, 2 remaining
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Grades</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{teacherStats.pendingGrades}</div>
            <p className="text-xs text-muted-foreground">
              Assignments to grade
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Attendance Rate</CardTitle>
            <ClipboardCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{teacherStats.attendanceRate}%</div>
            <p className="text-xs text-muted-foreground">
              This week average
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Schedule */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Today's Schedule</CardTitle>
            <CardDescription>Your classes for today</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {todaySchedule.map((schedule) => (
                <div key={schedule.id} className="flex items-center justify-between p-4 rounded-lg border">
                  <div className="flex items-center space-x-4">
                    <div className="flex flex-col">
                      <h4 className="font-medium text-gray-900">{schedule.subject}</h4>
                      <p className="text-sm text-gray-600">{schedule.class}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className="text-sm font-medium">{schedule.time}</p>
                      <p className="text-xs text-gray-500">{schedule.room}</p>
                    </div>
                    <Badge className={getStatusColor(schedule.status)}>
                      {schedule.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <Button variant="outline" className="w-full">
                View Full Schedule
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Tasks */}
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Tasks</CardTitle>
            <CardDescription>Things to do</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingTasks.map((task) => (
                <div key={task.id} className="p-3 rounded-lg border">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-sm font-medium text-gray-900">{task.task}</h4>
                    <Badge className={getPriorityColor(task.priority)}>
                      {task.priority}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{task.class}</span>
                    <span>Due: {task.dueDate}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <Button variant="outline" className="w-full">
                View All Tasks
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Progress and Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Course Progress */}
        <Card>
          <CardHeader>
            <CardTitle>Course Progress</CardTitle>
            <CardDescription>Curriculum completion status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Mathematics - Grade 10</span>
                  <span className="text-sm text-gray-500">75%</span>
                </div>
                <Progress value={75} className="h-2" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Physics - Grade 11</span>
                  <span className="text-sm text-gray-500">60%</span>
                </div>
                <Progress value={60} className="h-2" />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Mathematics - Grade 9</span>
                  <span className="text-sm text-gray-500">85%</span>
                </div>
                <Progress value={85} className="h-2" />
              </div>
            </div>
            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-800">
                Overall completion: {Math.round((teacherStats.completedLessons / teacherStats.totalLessons) * 100)}%
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activities */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activities</CardTitle>
            <CardDescription>Your latest actions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50">
                  {getActivityIcon(activity.type)}
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{activity.message}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <Button variant="outline" className="w-full">
                View All Activities
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Frequently used teaching tools</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center">
              <ClipboardCheck className="h-6 w-6 mb-2" />
              <span className="text-xs">Mark Attendance</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center">
              <Award className="h-6 w-6 mb-2" />
              <span className="text-xs">Enter Grades</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center">
              <FileText className="h-6 w-6 mb-2" />
              <span className="text-xs">Create Assignment</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center">
              <MessageSquare className="h-6 w-6 mb-2" />
              <span className="text-xs">Send Message</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center">
              <Calendar className="h-6 w-6 mb-2" />
              <span className="text-xs">Schedule Class</span>
            </Button>
            <Button variant="outline" className="h-20 flex flex-col items-center justify-center">
              <BookOpen className="h-6 w-6 mb-2" />
              <span className="text-xs">Lesson Plans</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TeacherDashboard;


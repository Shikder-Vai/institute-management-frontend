import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Calendar, Clock, BookOpen, Users, Award, DollarSign, Bell, User } from 'lucide-react';
import axios from 'axios';

const StudentDashboard = () => {
  const [studentData, setStudentData] = useState({
    profile: {},
    courses: [],
    timetable: [],
    attendance: {},
    grades: [],
    fees: {},
    announcements: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStudentData();
  }, []);

  const fetchStudentData = async () => {
    try {
      setLoading(true);
      // Mock data for now - replace with actual API calls
      const mockData = {
        profile: {
          name: 'John Doe',
          studentId: 'STU001',
          class: '10th Grade',
          section: 'A',
          rollNumber: '15',
          email: 'john.doe@example.com',
          phone: '+1234567890'
        },
        courses: [
          { id: 1, name: 'Mathematics', teacher: 'Mr. Smith', credits: 4 },
          { id: 2, name: 'Physics', teacher: 'Dr. Johnson', credits: 4 },
          { id: 3, name: 'Chemistry', teacher: 'Ms. Brown', credits: 3 },
          { id: 4, name: 'English', teacher: 'Mrs. Davis', credits: 3 },
          { id: 5, name: 'History', teacher: 'Mr. Wilson', credits: 2 }
        ],
        timetable: [
          { day: 'Monday', time: '9:00 AM', subject: 'Mathematics', room: 'Room 101' },
          { day: 'Monday', time: '10:00 AM', subject: 'Physics', room: 'Lab 1' },
          { day: 'Tuesday', time: '9:00 AM', subject: 'Chemistry', room: 'Lab 2' },
          { day: 'Tuesday', time: '11:00 AM', subject: 'English', room: 'Room 205' }
        ],
        attendance: {
          totalDays: 180,
          presentDays: 165,
          absentDays: 15,
          percentage: 91.7
        },
        grades: [
          { subject: 'Mathematics', grade: 'A', marks: 92, maxMarks: 100 },
          { subject: 'Physics', grade: 'B+', marks: 87, maxMarks: 100 },
          { subject: 'Chemistry', grade: 'A-', marks: 89, maxMarks: 100 },
          { subject: 'English', grade: 'A', marks: 94, maxMarks: 100 },
          { subject: 'History', grade: 'B', marks: 82, maxMarks: 100 }
        ],
        fees: {
          totalAmount: 5000,
          paidAmount: 3000,
          pendingAmount: 2000,
          dueDate: '2024-03-15'
        },
        announcements: [
          { id: 1, title: 'Mid-term Exams Schedule', date: '2024-02-20', type: 'exam' },
          { id: 2, title: 'Sports Day Event', date: '2024-02-25', type: 'event' },
          { id: 3, title: 'Parent-Teacher Meeting', date: '2024-03-01', type: 'meeting' }
        ]
      };
      setStudentData(mockData);
    } catch (error) {
      console.error('Error fetching student data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-primary to-primary/80 text-white p-6 rounded-lg">
        <h1 className="text-2xl font-bold">Welcome back, {studentData.profile.name}!</h1>
        <p className="text-primary-foreground/80">Student ID: {studentData.profile.studentId} | Class: {studentData.profile.class} - {studentData.profile.section}</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Attendance</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{studentData.attendance.percentage}%</div>
            <p className="text-xs text-muted-foreground">
              {studentData.attendance.presentDays}/{studentData.attendance.totalDays} days
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Enrolled Courses</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{studentData.courses.length}</div>
            <p className="text-xs text-muted-foreground">Active courses</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Grade</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">A-</div>
            <p className="text-xs text-muted-foreground">Overall performance</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Fees</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${studentData.fees.pendingAmount}</div>
            <p className="text-xs text-muted-foreground">Due: {studentData.fees.dueDate}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Schedule */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Today's Schedule
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {studentData.timetable.slice(0, 4).map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div>
                    <p className="font-medium">{item.subject}</p>
                    <p className="text-sm text-muted-foreground">{item.room}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{item.time}</p>
                    <Badge variant="outline">{item.day}</Badge>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">
              View Full Timetable
            </Button>
          </CardContent>
        </Card>

        {/* Recent Grades */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5" />
              Recent Grades
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {studentData.grades.map((grade, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div>
                    <p className="font-medium">{grade.subject}</p>
                    <p className="text-sm text-muted-foreground">{grade.marks}/{grade.maxMarks}</p>
                  </div>
                  <Badge 
                    variant={grade.grade.startsWith('A') ? 'default' : grade.grade.startsWith('B') ? 'secondary' : 'outline'}
                  >
                    {grade.grade}
                  </Badge>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">
              View All Grades
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Announcements */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Recent Announcements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {studentData.announcements.map((announcement) => (
                <div key={announcement.id} className="p-3 bg-muted rounded-lg">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium">{announcement.title}</p>
                      <p className="text-sm text-muted-foreground">{announcement.date}</p>
                    </div>
                    <Badge variant="outline">{announcement.type}</Badge>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">
              View All Announcements
            </Button>
          </CardContent>
        </Card>

        {/* Profile Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Profile Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Roll Number:</span>
                <span className="font-medium">{studentData.profile.rollNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Email:</span>
                <span className="font-medium">{studentData.profile.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Phone:</span>
                <span className="font-medium">{studentData.profile.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Class:</span>
                <span className="font-medium">{studentData.profile.class} - {studentData.profile.section}</span>
              </div>
            </div>
            <Button variant="outline" className="w-full mt-4">
              Edit Profile
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default StudentDashboard;


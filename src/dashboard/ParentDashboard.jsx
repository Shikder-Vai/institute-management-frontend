import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Calendar, Clock, BookOpen, Users, Award, DollarSign, Bell, User, MessageCircle, Phone } from 'lucide-react';
import axios from 'axios';

const ParentDashboard = () => {
  const [selectedChild, setSelectedChild] = useState('child1');
  const [parentData, setParentData] = useState({
    children: [],
    messages: [],
    meetings: [],
    notifications: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchParentData();
  }, []);

  const fetchParentData = async () => {
    try {
      setLoading(true);
      // Mock data for now - replace with actual API calls
      const mockData = {
        children: [
          {
            id: 'child1',
            name: 'John Doe',
            studentId: 'STU001',
            class: '10th Grade',
            section: 'A',
            rollNumber: '15',
            attendance: { percentage: 91.7, presentDays: 165, totalDays: 180 },
            grades: [
              { subject: 'Mathematics', grade: 'A', marks: 92, maxMarks: 100 },
              { subject: 'Physics', grade: 'B+', marks: 87, maxMarks: 100 },
              { subject: 'Chemistry', grade: 'A-', marks: 89, maxMarks: 100 },
              { subject: 'English', grade: 'A', marks: 94, maxMarks: 100 }
            ],
            fees: { totalAmount: 5000, paidAmount: 3000, pendingAmount: 2000, dueDate: '2024-03-15' },
            timetable: [
              { day: 'Monday', time: '9:00 AM', subject: 'Mathematics', teacher: 'Mr. Smith' },
              { day: 'Monday', time: '10:00 AM', subject: 'Physics', teacher: 'Dr. Johnson' }
            ]
          },
          {
            id: 'child2',
            name: 'Jane Doe',
            studentId: 'STU002',
            class: '8th Grade',
            section: 'B',
            rollNumber: '22',
            attendance: { percentage: 94.2, presentDays: 170, totalDays: 180 },
            grades: [
              { subject: 'Mathematics', grade: 'A+', marks: 96, maxMarks: 100 },
              { subject: 'Science', grade: 'A', marks: 91, maxMarks: 100 },
              { subject: 'English', grade: 'A', marks: 93, maxMarks: 100 },
              { subject: 'Social Studies', grade: 'B+', marks: 88, maxMarks: 100 }
            ],
            fees: { totalAmount: 4500, paidAmount: 4500, pendingAmount: 0, dueDate: null },
            timetable: [
              { day: 'Monday', time: '9:00 AM', subject: 'Mathematics', teacher: 'Ms. Brown' },
              { day: 'Monday', time: '10:00 AM', subject: 'Science', teacher: 'Mr. Wilson' }
            ]
          }
        ],
        messages: [
          { id: 1, from: 'Mr. Smith', subject: 'Math Assignment', date: '2024-02-20', read: false },
          { id: 2, from: 'Dr. Johnson', subject: 'Physics Lab Report', date: '2024-02-19', read: true },
          { id: 3, from: 'Principal', subject: 'Parent-Teacher Meeting', date: '2024-02-18', read: true }
        ],
        meetings: [
          { id: 1, teacher: 'Mr. Smith', subject: 'Mathematics', date: '2024-03-01', time: '10:00 AM', status: 'scheduled' },
          { id: 2, teacher: 'Dr. Johnson', subject: 'Physics', date: '2024-03-01', time: '11:00 AM', status: 'scheduled' }
        ],
        notifications: [
          { id: 1, title: 'Fee Payment Reminder', message: 'Fee payment due on March 15th', date: '2024-02-20', type: 'fee' },
          { id: 2, title: 'Exam Schedule Released', message: 'Mid-term exam schedule is now available', date: '2024-02-19', type: 'exam' },
          { id: 3, title: 'Sports Day Event', message: 'Annual sports day on February 25th', date: '2024-02-18', type: 'event' }
        ]
      };
      setParentData(mockData);
    } catch (error) {
      console.error('Error fetching parent data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getCurrentChild = () => {
    return parentData.children.find(child => child.id === selectedChild) || parentData.children[0];
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  const currentChild = getCurrentChild();

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-primary to-primary/80 text-white p-6 rounded-lg">
        <h1 className="text-2xl font-bold">Parent Dashboard</h1>
        <p className="text-primary-foreground/80">Monitor your children's academic progress and school activities</p>
      </div>

      {/* Child Selector */}
      <Card>
        <CardHeader>
          <CardTitle>Select Child</CardTitle>
          <CardDescription>Choose which child's information you want to view</CardDescription>
        </CardHeader>
        <CardContent>
          <Select value={selectedChild} onValueChange={setSelectedChild}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select a child" />
            </SelectTrigger>
            <SelectContent>
              {parentData.children.map((child) => (
                <SelectItem key={child.id} value={child.id}>
                  {child.name} - {child.class} ({child.studentId})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Child Overview */}
      {currentChild && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Attendance</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{currentChild.attendance.percentage}%</div>
                <p className="text-xs text-muted-foreground">
                  {currentChild.attendance.presentDays}/{currentChild.attendance.totalDays} days
                </p>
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
                <div className="text-2xl font-bold">${currentChild.fees.pendingAmount}</div>
                <p className="text-xs text-muted-foreground">
                  {currentChild.fees.pendingAmount > 0 ? `Due: ${currentChild.fees.dueDate}` : 'All paid'}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Class</CardTitle>
                <BookOpen className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{currentChild.class}</div>
                <p className="text-xs text-muted-foreground">Section {currentChild.section}</p>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="academic" className="space-y-4">
            <TabsList>
              <TabsTrigger value="academic">Academic Progress</TabsTrigger>
              <TabsTrigger value="communication">Communication</TabsTrigger>
              <TabsTrigger value="schedule">Schedule & Events</TabsTrigger>
            </TabsList>

            <TabsContent value="academic" className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
                      {currentChild.grades.map((grade, index) => (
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
                  </CardContent>
                </Card>

                {/* Attendance Details */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5" />
                      Attendance Summary
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span>Present Days</span>
                        <span className="font-bold text-green-600">{currentChild.attendance.presentDays}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Absent Days</span>
                        <span className="font-bold text-red-600">{currentChild.attendance.totalDays - currentChild.attendance.presentDays}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Total Days</span>
                        <span className="font-bold">{currentChild.attendance.totalDays}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full" 
                          style={{ width: `${currentChild.attendance.percentage}%` }}
                        ></div>
                      </div>
                      <p className="text-center text-sm text-muted-foreground">
                        {currentChild.attendance.percentage}% Attendance Rate
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="communication" className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Messages */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MessageCircle className="h-5 w-5" />
                      Recent Messages
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {parentData.messages.map((message) => (
                        <div key={message.id} className="p-3 bg-muted rounded-lg">
                          <div className="flex items-start justify-between">
                            <div>
                              <p className="font-medium">{message.subject}</p>
                              <p className="text-sm text-muted-foreground">From: {message.from}</p>
                              <p className="text-xs text-muted-foreground">{message.date}</p>
                            </div>
                            {!message.read && (
                              <Badge variant="destructive" className="text-xs">New</Badge>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                    <Button variant="outline" className="w-full mt-4">
                      View All Messages
                    </Button>
                  </CardContent>
                </Card>

                {/* Scheduled Meetings */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="h-5 w-5" />
                      Scheduled Meetings
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {parentData.meetings.map((meeting) => (
                        <div key={meeting.id} className="p-3 bg-muted rounded-lg">
                          <div className="flex items-start justify-between">
                            <div>
                              <p className="font-medium">{meeting.teacher}</p>
                              <p className="text-sm text-muted-foreground">{meeting.subject}</p>
                              <p className="text-xs text-muted-foreground">{meeting.date} at {meeting.time}</p>
                            </div>
                            <Badge variant="outline">{meeting.status}</Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                    <Button variant="outline" className="w-full mt-4">
                      Schedule New Meeting
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="schedule" className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Today's Schedule */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-5 w-5" />
                      Today's Schedule
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {currentChild.timetable.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                          <div>
                            <p className="font-medium">{item.subject}</p>
                            <p className="text-sm text-muted-foreground">Teacher: {item.teacher}</p>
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

                {/* Notifications */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bell className="h-5 w-5" />
                      Recent Notifications
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {parentData.notifications.map((notification) => (
                        <div key={notification.id} className="p-3 bg-muted rounded-lg">
                          <div className="flex items-start justify-between">
                            <div>
                              <p className="font-medium">{notification.title}</p>
                              <p className="text-sm text-muted-foreground">{notification.message}</p>
                              <p className="text-xs text-muted-foreground">{notification.date}</p>
                            </div>
                            <Badge variant="outline">{notification.type}</Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                    <Button variant="outline" className="w-full mt-4">
                      View All Notifications
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </>
      )}
    </div>
  );
};

export default ParentDashboard;


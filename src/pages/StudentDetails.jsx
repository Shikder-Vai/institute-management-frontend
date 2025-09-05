import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import {
  ArrowLeft,
  User,
  Book,
  Shield,
  Phone,
  Mail,
  Home,
  Calendar as CalendarIcon,
  Edit,
  Save,
  CheckCircle,
  XCircle,
  FileText,
} from "lucide-react";
import api from "../services/api";
import { useStudentDetails } from "../hooks/useStudentDetails"; // Import the custom hook
import { format } from "date-fns";

const DetailItem = ({
  icon,
  label,
  value,
  isEditing,
  onChange,
  name,
  type = "text",
}) => {
  if (isEditing) {
    return (
      <div className="space-y-2">
        <Label htmlFor={name}>{label}</Label>
        <Input
          id={name}
          name={name}
          type={type}
          value={value || ""}
          onChange={onChange}
        />
      </div>
    );
  }
  return (
    <div className="flex items-start space-x-3">
      <div className="flex-shrink-0">{icon}</div>
      <div>
        <p className="text-sm font-medium text-gray-500">{label}</p>
        <p className="text-base font-semibold">{value || "N/A"}</p>
      </div>
    </div>
  );
};

const StudentDetails = () => {
  const { id } = useParams();
  const { student, attendance, examResults, loading, setStudent } =
    useStudentDetails(id);
  const [isEditing, setIsEditing] = useState(false);
  const [editableStudent, setEditableStudent] = useState(null);

  useEffect(() => {
    if (student) {
      setEditableStudent(JSON.parse(JSON.stringify(student))); // Deep copy for editing
    }
  }, [student]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    const [parentKey, childKey] = name.split(".");

    if (childKey) {
      // Nested object like 'user.firstName'
      setEditableStudent((prev) => ({
        ...prev,
        [parentKey]: {
          ...prev[parentKey],
          [childKey]: value,
        },
      }));
    } else {
      // Top-level property like 'phone'
      setEditableStudent((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSaveChanges = async () => {
    try {
      const response = await api.put(`/students/${id}`, editableStudent);
      if (response.data.success) {
        setStudent(response.data.data.student); // Update the main student state via the hook
        setIsEditing(false);
      } else {
        console.error("Failed to update student:", response.data.message);
      }
    } catch (error) {
      console.error(
        "Error updating student:",
        error.response?.data?.message || error.message
      );
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!student) {
    return (
      <div className="text-center py-10">
        <h2 className="text-2xl font-bold">Student Not Found</h2>
        <p className="text-muted-foreground">
          The student you are looking for does not exist.
        </p>
        <Button asChild className="mt-4">
          <Link to="/students">
            <ArrowLeft className="mr-2 h-4 w-4" /> Go Back to Student List
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button asChild variant="outline" size="icon">
            <Link to="/students">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold">
              {student.user.firstName} {student.user.lastName}
            </h1>
            <p className="text-muted-foreground">
              Student ID: {student.studentId}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {isEditing ? (
            <>
              <Button variant="outline" onClick={() => setIsEditing(false)}>
                Cancel
              </Button>
              <Button onClick={handleSaveChanges}>
                <Save className="mr-2 h-4 w-4" /> Save Changes
              </Button>
            </>
          ) : (
            <Button onClick={() => setIsEditing(true)}>
              <Edit className="mr-2 h-4 w-4" /> Edit Profile
            </Button>
          )}
          <Badge
            variant={student.status === "active" ? "default" : "destructive"}
          >
            {student.status.charAt(0).toUpperCase() + student.status.slice(1)}
          </Badge>
        </div>
      </div>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="attendance">Attendance</TabsTrigger>
          <TabsTrigger value="exams">Exam Results</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" /> Personal Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <DetailItem
                    icon={<Mail className="h-5 w-5 text-primary" />}
                    label="Email Address"
                    value={
                      isEditing
                        ? editableStudent.user.email
                        : student.user.email
                    }
                    isEditing={isEditing}
                    onChange={handleInputChange}
                    name="user.email"
                    type="email"
                  />
                  <DetailItem
                    icon={<Phone className="h-5 w-5 text-primary" />}
                    label="Phone Number"
                    value={isEditing ? editableStudent.phone : student.phone}
                    isEditing={isEditing}
                    onChange={handleInputChange}
                    name="phone"
                  />
                  <DetailItem
                    icon={<Home className="h-5 w-5 text-primary" />}
                    label="Address"
                    value={
                      isEditing ? editableStudent.address : student.address
                    }
                    isEditing={isEditing}
                    onChange={handleInputChange}
                    name="address"
                  />
                  <DetailItem
                    icon={<CalendarIcon className="h-5 w-5 text-primary" />}
                    label="Date of Birth"
                    value={
                      isEditing
                        ? editableStudent.dateOfBirth?.split("T")[0] // Format for date input
                        : student.dateOfBirth
                        ? format(new Date(student.dateOfBirth), "PPP")
                        : "N/A"
                    }
                    isEditing={isEditing}
                    onChange={handleInputChange}
                    name="dateOfBirth"
                    type="date"
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Book className="h-5 w-5" /> Academic Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <DetailItem
                    label="Class"
                    value={
                      isEditing
                        ? editableStudent.class
                        : `${student.class} - Section ${student.section}`
                    }
                    isEditing={isEditing}
                    onChange={handleInputChange}
                    name="class"
                  />
                  <DetailItem
                    label="Roll Number"
                    value={
                      isEditing
                        ? editableStudent.rollNumber
                        : student.rollNumber
                    }
                    isEditing={isEditing}
                    onChange={handleInputChange}
                    name="rollNumber"
                  />
                  <DetailItem
                    label="Academic Year"
                    value={
                      isEditing
                        ? editableStudent.academicYear
                        : student.academicYear
                    }
                    isEditing={isEditing}
                    onChange={handleInputChange}
                    name="academicYear"
                  />
                </CardContent>
              </Card>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5" /> Guardian Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <DetailItem
                    icon={<User className="h-5 w-5 text-primary" />}
                    label="Parent/Guardian Name"
                    value={
                      isEditing
                        ? editableStudent.parentName
                        : student.parentName
                    }
                    isEditing={isEditing}
                    onChange={handleInputChange}
                    name="parentName"
                  />
                  <DetailItem
                    icon={<Phone className="h-5 w-5 text-primary" />}
                    label="Parent/Guardian Phone"
                    value={
                      isEditing
                        ? editableStudent.parentPhone
                        : student.parentPhone
                    }
                    isEditing={isEditing}
                    onChange={handleInputChange}
                    name="parentPhone"
                  />
                  <DetailItem
                    icon={<Mail className="h-5 w-5 text-primary" />}
                    label="Parent/Guardian Email"
                    value={
                      isEditing
                        ? editableStudent.parentEmail
                        : student.parentEmail
                    }
                    isEditing={isEditing}
                    onChange={handleInputChange}
                    name="parentEmail"
                    type="email"
                  />
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="attendance" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Attendance Summary</CardTitle>
            </CardHeader>
            <CardContent>
              {attendance ? (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                  <div className="p-4 bg-secondary rounded-lg">
                    <p className="text-3xl font-bold text-primary">
                      {attendance.attendancePercentage}%
                    </p>
                    <p className="text-sm text-muted-foreground">Overall</p>
                  </div>
                  <div className="p-4 bg-secondary rounded-lg">
                    <p className="text-3xl font-bold">
                      {attendance.presentDays}
                    </p>
                    <p className="text-sm text-muted-foreground">Present</p>
                  </div>
                  <div className="p-4 bg-secondary rounded-lg">
                    <p className="text-3xl font-bold">
                      {attendance.absentDays}
                    </p>
                    <p className="text-sm text-muted-foreground">Absent</p>
                  </div>
                  <div className="p-4 bg-secondary rounded-lg">
                    <p className="text-3xl font-bold">{attendance.totalDays}</p>
                    <p className="text-sm text-muted-foreground">Total Days</p>
                  </div>
                </div>
              ) : (
                <p>No attendance data available.</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="exams" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Examination Results</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Exam</TableHead>
                    <TableHead>Subject</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Marks</TableHead>
                    <TableHead>Grade</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {examResults.length > 0 ? (
                    examResults.map((result, index) => (
                      <TableRow key={index}>
                        <TableCell>{result.examType}</TableCell>
                        <TableCell>{result.subject}</TableCell>
                        <TableCell>
                          {format(new Date(result.examDate), "PPP")}
                        </TableCell>
                        <TableCell>{`${result.marksObtained} / ${result.totalMarks}`}</TableCell>
                        <TableCell>
                          <Badge>{result.grade}</Badge>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan="5" className="text-center">
                        No exam results found.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default StudentDetails;

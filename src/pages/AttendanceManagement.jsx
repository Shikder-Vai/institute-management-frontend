import React, { useState, useEffect, useCallback } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Badge } from "../components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../components/ui/tabs";
import { Checkbox } from "../components/ui/checkbox";
import { Calendar } from "../components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../components/ui/popover";
import {
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  Download,
  Upload,
  Filter,
  Users,
  Calendar as CalendarIcon,
  Clock,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { format } from "date-fns";
import api from "../services/api";

const AttendanceManagement = () => {
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [students, setStudents] = useState([]);
  // State for filters
  const [selectedClass, setSelectedClass] = useState("10th Grade");
  const [selectedSection, setSelectedSection] = useState("A");
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedSubject, setSelectedSubject] = useState("Mathematics");

  const [loading, setLoading] = useState(true);
  const [loadingStudents, setLoadingStudents] = useState(false);
  const [isMarkingAttendance, setIsMarkingAttendance] = useState(false);
  const [currentAttendance, setCurrentAttendance] = useState({});
  const [viewMode, setViewMode] = useState("records"); // 'records' or 'mark'

  const fetchAttendanceData = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        date: format(selectedDate, "yyyy-MM-dd"),
        class: selectedClass,
        section: selectedSection,
        ...(selectedSubject !== "all" && { subject: selectedSubject }),
      });
      const response = await api.get(`/attendance?${params.toString()}`);
      if (response.data.success) {
        setAttendanceRecords(response.data.data || []);
      } else {
        setAttendanceRecords([]);
      }
    } catch (error) {
      console.error("Error fetching attendance data:", error);
      setAttendanceRecords([]);
    } finally {
      setLoading(false);
    }
  }, [selectedClass, selectedSection, selectedDate, selectedSubject]);

  const fetchStudentsForMarking = useCallback(async () => {
    if (!selectedClass || !selectedSection) return;
    try {
      setLoadingStudents(true);
      const params = new URLSearchParams({
        class: selectedClass,
        section: selectedSection,
        limit: 100, // Fetch all students for the class
      });
      const response = await api.get(`/students?${params.toString()}`);
      if (response.data.success) {
        setStudents(response.data.data.students || []);
      } else {
        setStudents([]);
      }
    } catch (error) {
      console.error("Error fetching students:", error);
      setStudents([]);
    } finally {
      setLoadingStudents(false);
    }
  }, [selectedClass, selectedSection]);

  useEffect(() => {
    if (viewMode === "records") {
      fetchAttendanceData();
    } else if (viewMode === "mark") {
      fetchStudentsForMarking();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [viewMode, selectedClass, selectedSection, selectedDate, selectedSubject]);

  const handleMarkAttendance = async () => {
    try {
      setIsMarkingAttendance(true);
      const attendanceData = {
        class: selectedClass,
        section: selectedSection,
        subject: selectedSubject,
        date: format(selectedDate, "yyyy-MM-dd"),
        records: Object.entries(currentAttendance).map(([student, status]) => ({
          student,
          status,
        })),
      };

      const response = await api.post("/attendance", attendanceData);

      if (response.data.success) {
        alert("Attendance marked successfully!");
        setViewMode("records");
      } else {
        alert(`Failed to mark attendance: ${response.data.message}`);
      }

      setCurrentAttendance({});
    } catch (error) {
      console.error("Error marking attendance:", error);
      alert(
        `An error occurred: ${error.response?.data?.message || error.message}`
      );
    } finally {
      setIsMarkingAttendance(false);
    }
  };

  const getAttendanceStats = () => {
    const totalRecords = attendanceRecords.length;
    const presentCount = attendanceRecords.filter(
      (r) => r.status === "present"
    ).length;
    const absentCount = attendanceRecords.filter(
      (r) => r.status === "absent"
    ).length;
    const lateCount = attendanceRecords.filter(
      (r) => r.status === "late"
    ).length;

    return {
      total: totalRecords,
      present: presentCount,
      absent: absentCount,
      late: lateCount,
      presentPercentage:
        totalRecords > 0 ? ((presentCount / totalRecords) * 100).toFixed(1) : 0,
    };
  };

  const exportAttendance = () => {
    const csvContent =
      "data:text/csv;charset=utf-8," +
      "Student ID,Student Name,Class,Section,Subject,Date,Status,Teacher,Period,Remarks\n" +
      attendanceRecords
        .map(
          (record) =>
            `${record.studentId},${record.studentName},${record.class},${record.section},${record.subject},${record.date},${record.status},${record.teacher},${record.period},${record.remarks}`
        )
        .join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "attendance.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const stats = getAttendanceStats();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Attendance Management</h1>
          <p className="text-muted-foreground">
            Track and manage student attendance
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={exportAttendance}>
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button variant="outline">
            <Upload className="h-4 w-4 mr-2" />
            Import
          </Button>
          <Button
            onClick={() =>
              setViewMode(viewMode === "records" ? "mark" : "records")
            }
          >
            {viewMode === "records" ? (
              <>
                <Plus className="h-4 w-4 mr-2" />
                Mark Attendance
              </>
            ) : (
              <>
                <Eye className="h-4 w-4 mr-2" />
                View Records
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Records</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">Attendance records</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Present</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {stats.present}
            </div>
            <p className="text-xs text-muted-foreground">
              {stats.presentPercentage}% attendance
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Absent</CardTitle>
            <XCircle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {stats.absent}
            </div>
            <p className="text-xs text-muted-foreground">Students absent</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Late</CardTitle>
            <Clock className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">
              {stats.late}
            </div>
            <p className="text-xs text-muted-foreground">Late arrivals</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Date</CardTitle>
            <CalendarIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-lg font-bold">
              {format(selectedDate, "MMM dd")}
            </div>
            <p className="text-xs text-muted-foreground">
              {format(selectedDate, "yyyy")}
            </p>
          </CardContent>
        </Card>
      </div>

      {viewMode === "records" ? (
        <>
          {/* Filters */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="h-5 w-5" />
                Filters
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4 items-end">
                <div>
                  <Label>Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-40 justify-start text-left font-normal"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {format(selectedDate, "MMM dd, yyyy")}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={setSelectedDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div>
                  <Label htmlFor="class-filter">Class</Label>
                  <Select
                    value={selectedClass}
                    onValueChange={setSelectedClass}
                  >
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="All Classes" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Classes</SelectItem>
                      <SelectItem value="9th Grade">9th Grade</SelectItem>
                      <SelectItem value="10th Grade">10th Grade</SelectItem>
                      <SelectItem value="11th Grade">11th Grade</SelectItem>
                      <SelectItem value="12th Grade">12th Grade</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="section-filter">Section</Label>
                  <Select
                    value={selectedSection}
                    onValueChange={setSelectedSection}
                  >
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="All Sections" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Sections</SelectItem>
                      <SelectItem value="A">Section A</SelectItem>
                      <SelectItem value="B">Section B</SelectItem>
                      <SelectItem value="C">Section C</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="subject-filter">Subject</Label>
                  <Select
                    value={selectedSubject}
                    onValueChange={setSelectedSubject}
                  >
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="All Subjects" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Subjects</SelectItem>
                      <SelectItem value="Mathematics">Mathematics</SelectItem>
                      <SelectItem value="Physics">Physics</SelectItem>
                      <SelectItem value="Chemistry">Chemistry</SelectItem>
                      <SelectItem value="English">English</SelectItem>
                      <SelectItem value="History">History</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Attendance Records Table */}
          <Card>
            <CardHeader>
              <CardTitle>
                Attendance Records ({attendanceRecords.length})
              </CardTitle>
              <CardDescription>
                View and manage attendance records
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student ID</TableHead>
                    <TableHead>Student Name</TableHead>
                    <TableHead>Class</TableHead>
                    <TableHead>Subject</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Teacher</TableHead>
                    <TableHead>Remarks</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {attendanceRecords.map((record) => (
                    <TableRow key={record._id}>
                      <TableCell className="font-medium">
                        {record.student?.studentId || "N/A"}
                      </TableCell>
                      <TableCell>{record.student?.name || "N/A"}</TableCell>
                      <TableCell>
                        {record.class} - {record.section}
                      </TableCell>
                      <TableCell>{record.subject}</TableCell>
                      <TableCell>
                        {format(new Date(record.date), "yyyy-MM-dd")}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            record.status === "present"
                              ? "default"
                              : record.status === "absent"
                              ? "destructive"
                              : record.status === "late"
                              ? "secondary"
                              : "outline"
                          }
                        >
                          {record.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{record.teacher?.name || "N/A"}</TableCell>
                      <TableCell>{record.remarks}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </>
      ) : (
        /* Mark Attendance View */
        <Card>
          <CardHeader>
            <CardTitle>Mark Attendance</CardTitle>
            <CardDescription>
              Mark attendance for students on{" "}
              {format(selectedDate, "MMMM dd, yyyy")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Filters for Marking */}
              <div className="grid grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="mark-class">Class</Label>
                  <Select
                    value={selectedClass}
                    onValueChange={setSelectedClass}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select class" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="9th Grade">9th Grade</SelectItem>
                      <SelectItem value="10th Grade">10th Grade</SelectItem>
                      <SelectItem value="11th Grade">11th Grade</SelectItem>
                      <SelectItem value="12th Grade">12th Grade</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="mark-section">Section</Label>
                  <Select
                    value={selectedSection}
                    onValueChange={setSelectedSection}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select section" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="A">Section A</SelectItem>
                      <SelectItem value="B">Section B</SelectItem>
                      <SelectItem value="C">Section C</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="mark-subject">Subject</Label>
                  <Select
                    value={selectedSubject}
                    onValueChange={setSelectedSubject}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select subject" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Mathematics">Mathematics</SelectItem>
                      <SelectItem value="Physics">Physics</SelectItem>
                      <SelectItem value="Chemistry">Chemistry</SelectItem>
                      <SelectItem value="English">English</SelectItem>
                      <SelectItem value="History">History</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start text-left font-normal"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {format(selectedDate, "MMM dd, yyyy")}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={setSelectedDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>

              {/* Student List for Attendance */}
              {loadingStudents ? (
                <div className="flex items-center justify-center h-40">
                  <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary"></div>
                </div>
              ) : students.length > 0 ? (
                <div className="space-y-4 pt-4">
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-semibold">
                      Students in {selectedClass} - Section {selectedSection}
                    </h3>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          const allPresent = {};
                          students.forEach((student) => {
                            allPresent[student._id] = "present";
                          });
                          setCurrentAttendance(allPresent);
                        }}
                      >
                        Mark All Present
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          const allAbsent = {};
                          students.forEach((student) => {
                            allAbsent[student._id] = "absent";
                          });
                          setCurrentAttendance(allAbsent);
                        }}
                      >
                        Mark All Absent
                      </Button>
                    </div>
                  </div>

                  <div className="grid gap-4 max-h-[50vh] overflow-y-auto p-2">
                    {students.map((student) => (
                      <div
                        key={student._id}
                        className="flex items-center justify-between p-4 border rounded-lg"
                      >
                        <div>
                          <p className="font-medium">{student.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {student.studentId} | Roll No: {student.rollNumber}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            variant={
                              currentAttendance[student._id] === "present"
                                ? "default"
                                : "outline"
                            }
                            size="sm"
                            onClick={() =>
                              setCurrentAttendance({
                                ...currentAttendance,
                                [student._id]: "present",
                              })
                            }
                          >
                            Present
                          </Button>
                          <Button
                            variant={
                              currentAttendance[student._id] === "absent"
                                ? "destructive"
                                : "outline"
                            }
                            size="sm"
                            onClick={() =>
                              setCurrentAttendance({
                                ...currentAttendance,
                                [student._id]: "absent",
                              })
                            }
                          >
                            Absent
                          </Button>
                          <Button
                            variant={
                              currentAttendance[student._id] === "late"
                                ? "secondary"
                                : "outline"
                            }
                            size="sm"
                            onClick={() =>
                              setCurrentAttendance({
                                ...currentAttendance,
                                [student._id]: "late",
                              })
                            }
                          >
                            Late
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-end gap-2 pt-4">
                    <Button
                      variant="outline"
                      onClick={() => setViewMode("records")}
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={handleMarkAttendance}
                      disabled={
                        isMarkingAttendance ||
                        Object.keys(currentAttendance).length === 0
                      }
                    >
                      {isMarkingAttendance ? "Saving..." : "Save Attendance"}
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-center text-muted-foreground py-10">
                  <p>No students found for the selected class and section.</p>
                  <p className="text-sm">
                    Please select a class and section to begin marking
                    attendance.
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default AttendanceManagement;

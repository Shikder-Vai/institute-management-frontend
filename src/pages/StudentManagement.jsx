import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom"; // Import Link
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
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../components/ui/tabs";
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
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  Download,
  Upload, // Keep Upload icon
  Filter,
} from "lucide-react";
import api from "../services/api"; // Import the configured API service
import { useDebounce } from "../hooks/useDebounce";

const StudentManagement = () => {
  const [students, setStudents] = useState([]);
  // State for server-side filtering and pagination
  const [searchInput, setSearchInput] = useState("");
  const debouncedSearchTerm = useDebounce(searchInput, 500); // 500ms delay
  const [selectedClass, setSelectedClass] = useState("all");
  const [selectedSection, setSelectedSection] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState({
    totalPages: 1,
    total: 0,
  });

  const [loading, setLoading] = useState(true);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [newStudent, setNewStudent] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    class: "",
    section: "",
    rollNumber: "",
    dateOfBirth: "",
    address: "",
    parentName: "",
    parentPhone: "",
    parentEmail: "",
  });

  const fetchStudents = useCallback(async () => {
    // This function is now responsible for fetching paginated and filtered data
    try {
      setLoading(true);
      const params = new URLSearchParams({
        page: currentPage,
        limit: 10, // Or any other page size you prefer
        search: debouncedSearchTerm,
        // Only add filters if they are not 'all'
        ...(selectedClass !== "all" && { class: selectedClass }),
        ...(selectedSection !== "all" && { section: selectedSection }),
      });
      const response = await api.get(`/students?${params.toString()}`);
      if (response.data.success) {
        // Assuming paginated response structure
        setStudents(response.data.data.students || []);
        console.log("Fetched students:", response.data.data.students);
        setPagination(
          response.data.data.pagination || { totalPages: 1, total: 0 }
        );
      } else {
        setStudents([]); // Clear students on error
        setPagination({ totalPages: 1, total: 0 });
      }
    } catch (error) {
      console.error(
        "Error fetching students:",
        error.response?.data?.message || error.message
      );
      setStudents([]); // Clear students on error
      setPagination({ totalPages: 1, total: 0 });
    } finally {
      setLoading(false);
    }
  }, [currentPage, debouncedSearchTerm, selectedClass, selectedSection]); // Dependencies for useCallback

  useEffect(() => {
    fetchStudents();
    // Re-fetch when filters or page change
  }, [
    currentPage,
    debouncedSearchTerm,
    selectedClass,
    selectedSection,
    fetchStudents,
  ]);

  const handleAddStudent = useCallback(async () => {
    // Basic validation before sending to backend
    if (
      !newStudent.firstName ||
      !newStudent.lastName ||
      !newStudent.email ||
      !newStudent.class ||
      !newStudent.section
    ) {
      alert("Please fill in required fields: Name, Email, Class, Section");
      return;
    }

    try {
      // Structure the data to match the backend controller's expectations
      const studentPayload = {
        // User data
        firstName: newStudent.firstName,
        lastName: newStudent.lastName,
        email: newStudent.email,
        phone: newStudent.phone,
        address: newStudent.address,
        password: newStudent.email, // Using email as a default password

        // Student-specific data
        class: newStudent.class,
        section: newStudent.section,
        rollNumber: newStudent.rollNumber,
        academicYear: new Date().getFullYear().toString(), // Example: set current year
        dateOfBirth: newStudent.dateOfBirth,
        gender: newStudent.gender,

        // Guardian data structured as an array
        guardians: [
          {
            name: newStudent.parentName,
            phone: newStudent.parentPhone,
            email: newStudent.parentEmail,
          },
        ],
      };

      const response = await api.post("/students", studentPayload);
      if (response.data.success) {
        fetchStudents(); // Re-fetch all students to get the latest data including the new one
      }
      setIsAddDialogOpen(false);
      // Reset form fields
      setNewStudent({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        class: "",
        section: "",
        rollNumber: "",
        dateOfBirth: "",
        address: "",
        parentName: "",
        parentPhone: "",
        parentEmail: "",
      });
    } catch (error) {
      console.error(
        "Error adding student:",
        error.response?.data?.message || error.message
      );
    }
  }, [newStudent, fetchStudents]);

  const handleEditStudent = useCallback(async () => {
    try {
      const response = await api.put(
        `/students/${selectedStudent._id}`,
        selectedStudent
      ); // Assuming _id is used by MongoDB
      if (response.data.success) {
        fetchStudents(); // Re-fetch to ensure data consistency
      } else {
        console.error("Failed to update student:", response.data.message);
      }
      setIsEditDialogOpen(false);
      setSelectedStudent(null);
    } catch (error) {
      console.error(
        "Error updating student:",
        error.response?.data?.message || error.message
      );
    }
  }, [selectedStudent, fetchStudents]);

  const handleDeleteStudent = useCallback(
    async (studentId) => {
      if (window.confirm("Are you sure you want to delete this student?")) {
        try {
          const response = await api.delete(`/students/${studentId}`);
          if (response.data.success) {
            fetchStudents(); // Re-fetch to update the list
          } else {
            console.error("Failed to delete student:", response.data.message);
          }
        } catch (error) {
          console.error(
            "Error deleting student:",
            error.response?.data?.message || error.message
          );
        }
      }
    },
    [fetchStudents]
  );

  const exportStudents = () => {
    // Mock export functionality
    const csvContent =
      "data:text/csv;charset=utf-8," +
      "Name,Student ID,Class,Section,Email,Phone,Parent Name,Parent Phone\n" +
      students
        .map(
          (student) =>
            `${student.name},${student.studentId},${student.class},${student.section},${student.email},${student.phone},${student.parentName},${student.parentPhone}`
        )
        .join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "students.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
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
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Student Management</h1>
          <p className="text-muted-foreground">
            Manage student records and information
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={exportStudents}>
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button variant="outline">
            <Upload className="h-4 w-4 mr-2" />
            Import
          </Button>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Student
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Add New Student</DialogTitle>
                <DialogDescription>
                  Enter the student's information to create a new record.
                </DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    value={newStudent.firstName}
                    onChange={(e) =>
                      setNewStudent({
                        ...newStudent,
                        firstName: e.target.value,
                      })
                    }
                    placeholder="Enter first name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    value={newStudent.lastName}
                    onChange={(e) =>
                      setNewStudent({ ...newStudent, lastName: e.target.value })
                    }
                    placeholder="Enter last name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={newStudent.email}
                    onChange={(e) =>
                      setNewStudent({ ...newStudent, email: e.target.value })
                    }
                    placeholder="Enter email"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={newStudent.phone}
                    onChange={(e) =>
                      setNewStudent({ ...newStudent, phone: e.target.value })
                    }
                    placeholder="Enter phone number"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dateOfBirth">Date of Birth</Label>
                  <Input
                    id="dateOfBirth"
                    type="date"
                    value={newStudent.dateOfBirth}
                    onChange={(e) =>
                      setNewStudent({
                        ...newStudent,
                        dateOfBirth: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="class">Class</Label>
                  <Select
                    value={newStudent.class}
                    onValueChange={(value) =>
                      setNewStudent({ ...newStudent, class: value })
                    }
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
                <div className="space-y-2">
                  <Label htmlFor="section">Section</Label>
                  <Select
                    value={newStudent.section}
                    onValueChange={(value) =>
                      setNewStudent({ ...newStudent, section: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select section" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="A">A</SelectItem>
                      <SelectItem value="B">B</SelectItem>
                      <SelectItem value="C">C</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="rollNumber">Roll Number</Label>
                  <Input
                    id="rollNumber"
                    value={newStudent.rollNumber}
                    onChange={(e) =>
                      setNewStudent({
                        ...newStudent,
                        rollNumber: e.target.value,
                      })
                    }
                    placeholder="Enter roll number"
                  />
                </div>
                <div className="space-y-2 col-span-2">
                  <Label htmlFor="address">Address</Label>
                  <Input
                    id="address"
                    value={newStudent.address}
                    onChange={(e) =>
                      setNewStudent({ ...newStudent, address: e.target.value })
                    }
                    placeholder="Enter address"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="parentName">Parent Name</Label>
                  <Input
                    id="parentName"
                    value={newStudent.parentName}
                    onChange={(e) =>
                      setNewStudent({
                        ...newStudent,
                        parentName: e.target.value,
                      })
                    }
                    placeholder="Enter parent name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="parentPhone">Parent Phone</Label>
                  <Input
                    id="parentPhone"
                    value={newStudent.parentPhone}
                    onChange={(e) =>
                      setNewStudent({
                        ...newStudent,
                        parentPhone: e.target.value,
                      })
                    }
                    placeholder="Enter parent phone"
                  />
                </div>
                <div className="space-y-2 col-span-2">
                  <Label htmlFor="parentEmail">Parent Email</Label>
                  <Input
                    id="parentEmail"
                    type="email"
                    value={newStudent.parentEmail}
                    onChange={(e) =>
                      setNewStudent({
                        ...newStudent,
                        parentEmail: e.target.value,
                      })
                    }
                    placeholder="Enter parent email"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button
                  variant="outline"
                  onClick={() => setIsAddDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button onClick={handleAddStudent}>Add Student</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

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
            <div className="flex-1">
              <Label htmlFor="search">Search</Label>
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="search"
                  placeholder="Search by name, student ID, or email..."
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="class-filter">Class</Label>
              <Select value={selectedClass} onValueChange={setSelectedClass}>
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
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="All Sections" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sections</SelectItem>
                  <SelectItem value="A">A</SelectItem>
                  <SelectItem value="B">B</SelectItem>
                  <SelectItem value="C">C</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Students Table */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Students ({pagination.total})</CardTitle>
          <CardDescription>Manage and view all student records</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Class</TableHead>
                <TableHead>Section</TableHead>
                <TableHead>Roll No.</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {students.map((student) => (
                <TableRow key={student._id}>
                  <TableCell className="font-medium">
                    {student.studentId || student._id}
                  </TableCell>{" "}
                  {/* Use _id if studentId is not present */}\
                  <TableCell>
                    {student.user?.firstName} {student.user?.lastName}
                  </TableCell>
                  <TableCell>{student.class}</TableCell>
                  <TableCell>{student.section}</TableCell>
                  <TableCell>{student.rollNumber}</TableCell>
                  <TableCell>{student.user?.email}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        student.status === "active" ? "default" : "secondary"
                      }
                    >
                      {student.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      {" "}
                      {/* Reduced gap for better fit */}\
                      <Link to={`/students/${student._id}`}>
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </Link>
                      <Dialog
                        open={
                          isEditDialogOpen &&
                          selectedStudent?._id === student._id
                        }
                        onOpenChange={(open) => {
                          setIsEditDialogOpen(open);
                          if (open) setSelectedStudent(student);
                          else setSelectedStudent(null);
                        }}
                      >
                        <DialogTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>Edit Student</DialogTitle>
                            <DialogDescription>
                              Update the student's information.
                            </DialogDescription>
                          </DialogHeader>
                          {selectedStudent && (
                            <div className="grid grid-cols-2 gap-3">
                              {" "}
                              {/* Reduced gap for better fit */}
                              <div className="space-y-2 col-span-1">
                                <Label htmlFor="edit-firstName">
                                  First Name
                                </Label>
                                <Input
                                  id="edit-firstName"
                                  value={selectedStudent.user.firstName}
                                  onChange={(e) =>
                                    setSelectedStudent({
                                      ...selectedStudent,
                                      user: {
                                        ...selectedStudent.user,
                                        firstName: e.target.value,
                                      },
                                    })
                                  }
                                />
                              </div>
                              <div className="space-y-2 col-span-1">
                                <Label htmlFor="edit-lastName">Last Name</Label>
                                <Input
                                  id="edit-lastName"
                                  value={selectedStudent.user.lastName}
                                  onChange={(e) =>
                                    setSelectedStudent({
                                      ...selectedStudent,
                                      user: {
                                        ...selectedStudent.user,
                                        lastName: e.target.value,
                                      },
                                    })
                                  }
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="edit-email">Email</Label>
                                <Input
                                  id="edit-email"
                                  type="email"
                                  value={selectedStudent.user.email}
                                  onChange={(e) =>
                                    setSelectedStudent({
                                      ...selectedStudent,
                                      user: {
                                        ...selectedStudent.user,
                                        email: e.target.value,
                                      },
                                    })
                                  }
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="edit-phone">Phone</Label>
                                <Input
                                  id="edit-phone"
                                  value={selectedStudent.phone}
                                  onChange={(e) =>
                                    setSelectedStudent({
                                      ...selectedStudent,
                                      phone: e.target.value,
                                    })
                                  }
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="edit-class">Class</Label>
                                <Select
                                  value={selectedStudent.class}
                                  onValueChange={(value) =>
                                    setSelectedStudent({
                                      ...selectedStudent,
                                      class: value,
                                    })
                                  }
                                >
                                  <SelectTrigger>
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="9th Grade">
                                      9th Grade
                                    </SelectItem>
                                    <SelectItem value="10th Grade">
                                      10th Grade
                                    </SelectItem>
                                    <SelectItem value="11th Grade">
                                      11th Grade
                                    </SelectItem>
                                    <SelectItem value="12th Grade">
                                      12th Grade
                                    </SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="edit-section">Section</Label>
                                <Select
                                  value={selectedStudent.section}
                                  onValueChange={(value) =>
                                    setSelectedStudent({
                                      ...selectedStudent,
                                      section: value,
                                    })
                                  }
                                >
                                  <SelectTrigger>
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="A">A</SelectItem>
                                    <SelectItem value="B">B</SelectItem>
                                    <SelectItem value="C">C</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="edit-rollNumber">
                                  Roll Number
                                </Label>
                                <Input
                                  id="edit-rollNumber"
                                  value={selectedStudent.rollNumber}
                                  onChange={(e) =>
                                    setSelectedStudent({
                                      ...selectedStudent,
                                      rollNumber: e.target.value,
                                    })
                                  }
                                />
                              </div>
                            </div>
                          )}
                          <DialogFooter>
                            <Button
                              variant="outline"
                              onClick={() => setIsEditDialogOpen(false)}
                            >
                              Cancel
                            </Button>
                            <Button onClick={handleEditStudent}>
                              Update Student
                            </Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteStudent(student._id)}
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
        {/* Pagination Controls */}
        <div className="flex items-center justify-between p-4 border-t">
          <div className="text-sm text-muted-foreground">
            Showing {students.length} of {pagination.total} students.
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
            >
              Previous
            </Button>
            <span className="text-sm">
              Page {currentPage} of {pagination.totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                setCurrentPage((prev) =>
                  Math.min(prev + 1, pagination.totalPages)
                )
              }
              disabled={currentPage === pagination.totalPages}
            >
              Next
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default StudentManagement;

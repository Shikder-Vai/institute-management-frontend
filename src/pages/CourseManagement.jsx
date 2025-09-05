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
import { Textarea } from "../components/ui/textarea";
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
  Filter,
} from "lucide-react";
import api from "../services/api";

const CourseManagement = () => {
  const [courses, setCourses] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState({
    totalPages: 1,
    totalCourses: 0,
  });
  const [loading, setLoading] = useState(true);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [newCourse, setNewCourse] = useState({
    title: "",
    code: "",
    description: "",
    credits: "",
    department: "",
  });

  const fetchCourses = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        page: currentPage,
        limit: 10,
        search: searchTerm,
        ...(selectedDepartment !== "all" && { department: selectedDepartment }),
      });
      const response = await api.get(`/courses?${params.toString()}`);
      if (response.data.success) {
        setCourses(response.data.data.courses || []);
        setPagination(
          response.data.data.pagination || { totalPages: 1, totalCourses: 0 }
        );
      } else {
        console.error("Failed to fetch courses:", response.data.message);
        setCourses([]);
      }
    } catch (error) {
      console.error(
        "Error fetching courses:",
        error.response?.data?.message || error.message
      );
      setCourses([]);
    } finally {
      setLoading(false);
    }
  }, [currentPage, searchTerm, selectedDepartment]);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  const handleAddCourse = useCallback(async () => {
    if (!newCourse.title || !newCourse.code || !newCourse.credits) {
      alert("Please fill in required fields: Title, Code, and Credits.");
      return;
    }
    try {
      const response = await api.post("/courses", newCourse);
      if (response.data.success) {
        fetchCourses();
        setIsAddDialogOpen(false);
        setNewCourse({
          title: "",
          code: "",
          description: "",
          credits: "",
          department: "",
        });
      } else {
        console.error("Failed to add course:", response.data.message);
      }
    } catch (error) {
      console.error(
        "Error adding course:",
        error.response?.data?.message || error.message
      );
    }
  }, [newCourse, fetchCourses]);

  const handleEditCourse = useCallback(async () => {
    if (!selectedCourse) return;
    try {
      const response = await api.put(
        `/courses/${selectedCourse._id}`,
        selectedCourse
      );
      if (response.data.success) {
        fetchCourses();
        setIsEditDialogOpen(false);
        setSelectedCourse(null);
      } else {
        console.error("Failed to update course:", response.data.message);
      }
    } catch (error) {
      console.error(
        "Error updating course:",
        error.response?.data?.message || error.message
      );
    }
  }, [selectedCourse, fetchCourses]);

  const handleDeleteCourse = useCallback(
    async (courseId) => {
      if (window.confirm("Are you sure you want to delete this course?")) {
        try {
          const response = await api.delete(`/courses/${courseId}`);
          if (response.data.success) {
            fetchCourses();
          } else {
            console.error("Failed to delete course:", response.data.message);
          }
        } catch (error) {
          console.error(
            "Error deleting course:",
            error.response?.data?.message || error.message
          );
        }
      }
    },
    [fetchCourses]
  );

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
          <h1 className="text-3xl font-bold">Course Management</h1>
          <p className="text-muted-foreground">
            Manage academic courses and subjects
          </p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Course
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Course</DialogTitle>
              <DialogDescription>
                Enter the course details to create a new academic course.
              </DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="space-y-2 col-span-2">
                <Label htmlFor="title">Course Title</Label>
                <Input
                  id="title"
                  value={newCourse.title}
                  onChange={(e) =>
                    setNewCourse({ ...newCourse, title: e.target.value })
                  }
                  placeholder="e.g., Introduction to Physics"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="code">Course Code</Label>
                <Input
                  id="code"
                  value={newCourse.code}
                  onChange={(e) =>
                    setNewCourse({ ...newCourse, code: e.target.value })
                  }
                  placeholder="e.g., PHY101"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="credits">Credits</Label>
                <Input
                  id="credits"
                  type="number"
                  value={newCourse.credits}
                  onChange={(e) =>
                    setNewCourse({ ...newCourse, credits: e.target.value })
                  }
                  placeholder="e.g., 3"
                />
              </div>
              <div className="space-y-2 col-span-2">
                <Label htmlFor="department">Department</Label>
                <Select
                  value={newCourse.department}
                  onValueChange={(value) =>
                    setNewCourse({ ...newCourse, department: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Science">Science</SelectItem>
                    <SelectItem value="Arts">Arts</SelectItem>
                    <SelectItem value="Commerce">Commerce</SelectItem>
                    <SelectItem value="Mathematics">Mathematics</SelectItem>
                    <SelectItem value="Engineering">Engineering</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2 col-span-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={newCourse.description}
                  onChange={(e) =>
                    setNewCourse({ ...newCourse, description: e.target.value })
                  }
                  placeholder="Enter a brief course description"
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
              <Button onClick={handleAddCourse}>Add Course</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" /> Filters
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
                  placeholder="Search by course title or code..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="department-filter">Department</Label>
              <Select
                value={selectedDepartment}
                onValueChange={setSelectedDepartment}
              >
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="All Departments" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  <SelectItem value="Science">Science</SelectItem>
                  <SelectItem value="Arts">Arts</SelectItem>
                  <SelectItem value="Commerce">Commerce</SelectItem>
                  <SelectItem value="Mathematics">Mathematics</SelectItem>
                  <SelectItem value="Engineering">Engineering</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Courses Table */}
      <Card>
        <CardHeader>
          <CardTitle>Courses ({pagination.totalCourses})</CardTitle>
          <CardDescription>
            Manage and view all available courses
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Course Code</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Credits</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {courses.map((course) => (
                <TableRow key={course._id}>
                  <TableCell className="font-medium">{course.code}</TableCell>
                  <TableCell>{course.title}</TableCell>
                  <TableCell>{course.department}</TableCell>
                  <TableCell>{course.credits}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        course.status === "active" ? "default" : "secondary"
                      }
                    >
                      {course.status || "active"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Dialog
                        open={
                          isEditDialogOpen && selectedCourse?._id === course._id
                        }
                        onOpenChange={(open) => {
                          if (open) {
                            setSelectedCourse(course);
                            setIsEditDialogOpen(true);
                          } else {
                            setIsEditDialogOpen(false);
                            setSelectedCourse(null);
                          }
                        }}
                      >
                        <DialogTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>Edit Course</DialogTitle>
                            <DialogDescription>
                              Update the course details.
                            </DialogDescription>
                          </DialogHeader>
                          {selectedCourse && (
                            <div className="grid grid-cols-2 gap-4 py-4">
                              <div className="space-y-2 col-span-2">
                                <Label htmlFor="edit-title">Course Title</Label>
                                <Input
                                  id="edit-title"
                                  value={selectedCourse.title}
                                  onChange={(e) =>
                                    setSelectedCourse({
                                      ...selectedCourse,
                                      title: e.target.value,
                                    })
                                  }
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="edit-code">Course Code</Label>
                                <Input
                                  id="edit-code"
                                  value={selectedCourse.code}
                                  onChange={(e) =>
                                    setSelectedCourse({
                                      ...selectedCourse,
                                      code: e.target.value,
                                    })
                                  }
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="edit-credits">Credits</Label>
                                <Input
                                  id="edit-credits"
                                  type="number"
                                  value={selectedCourse.credits}
                                  onChange={(e) =>
                                    setSelectedCourse({
                                      ...selectedCourse,
                                      credits: e.target.value,
                                    })
                                  }
                                />
                              </div>
                              <div className="space-y-2 col-span-2">
                                <Label htmlFor="edit-department">
                                  Department
                                </Label>
                                <Select
                                  value={selectedCourse.department}
                                  onValueChange={(value) =>
                                    setSelectedCourse({
                                      ...selectedCourse,
                                      department: value,
                                    })
                                  }
                                >
                                  <SelectTrigger>
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="Science">
                                      Science
                                    </SelectItem>
                                    <SelectItem value="Arts">Arts</SelectItem>
                                    <SelectItem value="Commerce">
                                      Commerce
                                    </SelectItem>
                                    <SelectItem value="Mathematics">
                                      Mathematics
                                    </SelectItem>
                                    <SelectItem value="Engineering">
                                      Engineering
                                    </SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div className="space-y-2 col-span-2">
                                <Label htmlFor="edit-description">
                                  Description
                                </Label>
                                <Textarea
                                  id="edit-description"
                                  value={selectedCourse.description}
                                  onChange={(e) =>
                                    setSelectedCourse({
                                      ...selectedCourse,
                                      description: e.target.value,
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
                            <Button onClick={handleEditCourse}>
                              Update Course
                            </Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteCourse(course._id)}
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
            Showing {courses.length} of {pagination.totalCourses} courses.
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
              disabled={
                currentPage === pagination.totalPages ||
                pagination.totalPages === 0
              }
            >
              Next
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default CourseManagement;

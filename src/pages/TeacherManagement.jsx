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
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  Download,
  Upload,
  Filter,
} from "lucide-react";
import api from "../services/api";

const TeacherManagement = () => {
  const [teachers, setTeachers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState({
    totalPages: 1,
    totalTeachers: 0,
  });
  const [loading, setLoading] = useState(true);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [newTeacher, setNewTeacher] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    subject: "",
    dateOfBirth: "",
    address: "",
  });

  const fetchTeachers = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        page: currentPage,
        limit: 10,
        search: searchTerm,
        ...(selectedDepartment !== "all" && { department: selectedDepartment }),
      });
      const response = await api.get(`/teachers?${params.toString()}`);
      if (response.data.success) {
        setTeachers(response.data.data.teachers || []);
        setPagination(
          response.data.data.pagination || { totalPages: 1, totalTeachers: 0 }
        );
      } else {
        console.error("Failed to fetch teachers:", response.data.message);
        setTeachers([]);
      }
    } catch (error) {
      console.error(
        "Error fetching teachers:",
        error.response?.data?.message || error.message
      );
      setTeachers([]);
    } finally {
      setLoading(false);
    }
  }, [currentPage, searchTerm, selectedDepartment]);

  useEffect(() => {
    fetchTeachers();
  }, [fetchTeachers]);

  const handleAddTeacher = useCallback(async () => {
    if (!newTeacher.name || !newTeacher.email || !newTeacher.department) {
      alert("Please fill in required fields: Name, Email, Department");
      return;
    }
    try {
      const response = await api.post("/teachers", newTeacher);
      if (response.data.success) {
        fetchTeachers();
        setIsAddDialogOpen(false);
        setNewTeacher({
          name: "",
          email: "",
          phone: "",
          department: "",
          subject: "",
          dateOfBirth: "",
          address: "",
        });
      } else {
        console.error("Failed to add teacher:", response.data.message);
      }
    } catch (error) {
      console.error(
        "Error adding teacher:",
        error.response?.data?.message || error.message
      );
    }
  }, [newTeacher, fetchTeachers]);

  const handleEditTeacher = useCallback(async () => {
    if (!selectedTeacher) return;
    try {
      const response = await api.put(
        `/teachers/${selectedTeacher._id}`,
        selectedTeacher
      );
      if (response.data.success) {
        fetchTeachers();
        setIsEditDialogOpen(false);
        setSelectedTeacher(null);
      } else {
        console.error("Failed to update teacher:", response.data.message);
      }
    } catch (error) {
      console.error(
        "Error updating teacher:",
        error.response?.data?.message || error.message
      );
    }
  }, [selectedTeacher, fetchTeachers]);

  const handleDeleteTeacher = useCallback(
    async (teacherId) => {
      if (window.confirm("Are you sure you want to delete this teacher?")) {
        try {
          const response = await api.delete(`/teachers/${teacherId}`);
          if (response.data.success) {
            fetchTeachers();
          } else {
            console.error("Failed to delete teacher:", response.data.message);
          }
        } catch (error) {
          console.error(
            "Error deleting teacher:",
            error.response?.data?.message || error.message
          );
        }
      }
    },
    [fetchTeachers]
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
          <h1 className="text-3xl font-bold">Teacher Management</h1>
          <p className="text-muted-foreground">
            Manage teacher records and information
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Teacher
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Add New Teacher</DialogTitle>
                <DialogDescription>
                  Enter the teacher's information to create a new record.
                </DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-2 gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={newTeacher.name}
                    onChange={(e) =>
                      setNewTeacher({ ...newTeacher, name: e.target.value })
                    }
                    placeholder="Enter full name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={newTeacher.email}
                    onChange={(e) =>
                      setNewTeacher({ ...newTeacher, email: e.target.value })
                    }
                    placeholder="Enter email"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={newTeacher.phone}
                    onChange={(e) =>
                      setNewTeacher({ ...newTeacher, phone: e.target.value })
                    }
                    placeholder="Enter phone number"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dateOfBirth">Date of Birth</Label>
                  <Input
                    id="dateOfBirth"
                    type="date"
                    value={newTeacher.dateOfBirth}
                    onChange={(e) =>
                      setNewTeacher({
                        ...newTeacher,
                        dateOfBirth: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="department">Department</Label>
                  <Select
                    value={newTeacher.department}
                    onValueChange={(value) =>
                      setNewTeacher({ ...newTeacher, department: value })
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
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject">Primary Subject</Label>
                  <Input
                    id="subject"
                    value={newTeacher.subject}
                    onChange={(e) =>
                      setNewTeacher({ ...newTeacher, subject: e.target.value })
                    }
                    placeholder="e.g., Physics"
                  />
                </div>
                <div className="space-y-2 col-span-2">
                  <Label htmlFor="address">Address</Label>
                  <Input
                    id="address"
                    value={newTeacher.address}
                    onChange={(e) =>
                      setNewTeacher({ ...newTeacher, address: e.target.value })
                    }
                    placeholder="Enter address"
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
                <Button onClick={handleAddTeacher}>Add Teacher</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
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
                  placeholder="Search by name, teacher ID, or email..."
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
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Teachers Table */}
      <Card>
        <CardHeader>
          <CardTitle>Teachers ({pagination.totalTeachers})</CardTitle>
          <CardDescription>Manage and view all teacher records</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Teacher ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {teachers.map((teacher) => (
                <TableRow key={teacher._id}>
                  <TableCell className="font-medium">
                    {teacher.teacherId || teacher._id}
                  </TableCell>
                  <TableCell>{teacher.name}</TableCell>
                  <TableCell>{teacher.department}</TableCell>
                  <TableCell>{teacher.subject}</TableCell>
                  <TableCell>{teacher.email}</TableCell>
                  <TableCell>{teacher.phone}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        teacher.status === "active" ? "default" : "secondary"
                      }
                    >
                      {teacher.status || "active"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Dialog
                        open={
                          isEditDialogOpen &&
                          selectedTeacher?._id === teacher._id
                        }
                        onOpenChange={(open) => {
                          if (open) {
                            setSelectedTeacher(teacher);
                            setIsEditDialogOpen(true);
                          } else {
                            setIsEditDialogOpen(false);
                            setSelectedTeacher(null);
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
                            <DialogTitle>Edit Teacher</DialogTitle>
                            <DialogDescription>
                              Update the teacher's information.
                            </DialogDescription>
                          </DialogHeader>
                          {selectedTeacher && (
                            <div className="grid grid-cols-2 gap-4 py-4">
                              <div className="space-y-2">
                                <Label htmlFor="edit-name">Full Name</Label>
                                <Input
                                  id="edit-name"
                                  value={selectedTeacher.name}
                                  onChange={(e) =>
                                    setSelectedTeacher({
                                      ...selectedTeacher,
                                      name: e.target.value,
                                    })
                                  }
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="edit-email">Email</Label>
                                <Input
                                  id="edit-email"
                                  type="email"
                                  value={selectedTeacher.email}
                                  onChange={(e) =>
                                    setSelectedTeacher({
                                      ...selectedTeacher,
                                      email: e.target.value,
                                    })
                                  }
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="edit-phone">Phone</Label>
                                <Input
                                  id="edit-phone"
                                  value={selectedTeacher.phone}
                                  onChange={(e) =>
                                    setSelectedTeacher({
                                      ...selectedTeacher,
                                      phone: e.target.value,
                                    })
                                  }
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="edit-department">
                                  Department
                                </Label>
                                <Select
                                  value={selectedTeacher.department}
                                  onValueChange={(value) =>
                                    setSelectedTeacher({
                                      ...selectedTeacher,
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
                                  </SelectContent>
                                </Select>
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="edit-subject">
                                  Primary Subject
                                </Label>
                                <Input
                                  id="edit-subject"
                                  value={selectedTeacher.subject}
                                  onChange={(e) =>
                                    setSelectedTeacher({
                                      ...selectedTeacher,
                                      subject: e.target.value,
                                    })
                                  }
                                />
                              </div>
                              <div className="space-y-2 col-span-2">
                                <Label htmlFor="edit-address">Address</Label>
                                <Input
                                  id="edit-address"
                                  value={selectedTeacher.address}
                                  onChange={(e) =>
                                    setSelectedTeacher({
                                      ...selectedTeacher,
                                      address: e.target.value,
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
                            <Button onClick={handleEditTeacher}>
                              Update Teacher
                            </Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteTeacher(teacher._id)}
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
            Showing {teachers.length} of {pagination.totalTeachers} teachers.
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

export default TeacherManagement;

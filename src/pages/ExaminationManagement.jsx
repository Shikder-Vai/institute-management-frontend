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
  Filter,
  FileText,
  Calendar as CalendarIcon,
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../components/ui/popover";
import { Calendar } from "../components/ui/calendar";
import { format } from "date-fns";
import api from "../services/api";

const ExaminationManagement = () => {
  const [exams, setExams] = useState([]);
  const [students, setStudents] = useState([]);
  const [results, setResults] = useState({});
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState({
    totalPages: 1,
    totalExams: 0,
  });
  const [loading, setLoading] = useState(true);
  const [isAddExamOpen, setIsAddExamOpen] = useState(false);
  const [isManageResultsOpen, setIsManageResultsOpen] = useState(false);
  const [selectedExam, setSelectedExam] = useState(null);
  const [newExam, setNewExam] = useState({
    title: "",
    class: "",
    section: "",
    subject: "",
    date: new Date(),
    maxMarks: 100,
  });

  const fetchExams = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        page: currentPage,
        limit: 10,
        search: searchTerm,
      });
      const response = await api.get(`/examinations?${params.toString()}`);
      if (response.data.success) {
        setExams(response.data.data.exams || []);
        setPagination(
          response.data.data.pagination || { totalPages: 1, totalExams: 0 }
        );
      }
    } catch (error) {
      console.error("Error fetching exams:", error);
    } finally {
      setLoading(false);
    }
  }, [currentPage, searchTerm]);

  useEffect(() => {
    fetchExams();
  }, [fetchExams]);

  const handleAddExam = useCallback(async () => {
    if (!newExam.title || !newExam.class || !newExam.subject) {
      alert("Please fill in Title, Class, and Subject.");
      return;
    }
    try {
      const response = await api.post("/examinations", {
        ...newExam,
        date: format(newExam.date, "yyyy-MM-dd"),
      });
      if (response.data.success) {
        fetchExams();
        setIsAddExamOpen(false);
        setNewExam({
          title: "",
          class: "",
          section: "",
          subject: "",
          date: new Date(),
          maxMarks: 100,
        });
      }
    } catch (error) {
      console.error(
        "Error adding exam:",
        error.response?.data?.message || error.message
      );
    }
  }, [newExam, fetchExams]);

  const handleDeleteExam = useCallback(
    async (examId) => {
      if (
        window.confirm("Are you sure you want to delete this exam schedule?")
      ) {
        try {
          await api.delete(`/examinations/${examId}`);
          fetchExams();
        } catch (error) {
          console.error("Error deleting exam:", error);
        }
      }
    },
    [fetchExams]
  );

  const openManageResults = async (exam) => {
    setSelectedExam(exam);
    try {
      // Fetch students for the exam's class
      const studentRes = await api.get(
        `/students?class=${exam.class}&section=${exam.section}&limit=100`
      );
      if (studentRes.data.success) {
        setStudents(studentRes.data.data.students || []);
      }
      // Fetch existing results for this exam
      const resultsRes = await api.get(`/examinations/${exam._id}/results`);
      if (resultsRes.data.success) {
        const resultsMap = (resultsRes.data.data || []).reduce(
          (acc, result) => {
            acc[result.student._id] = result.marksObtained;
            return acc;
          },
          {}
        );
        setResults(resultsMap);
      }
    } catch (error) {
      console.error("Error fetching data for results management:", error);
    }
    setIsManageResultsOpen(true);
  };

  const handleSaveResults = useCallback(async () => {
    if (!selectedExam) return;
    const resultsPayload = Object.entries(results).map(
      ([studentId, marks]) => ({
        student: studentId,
        marksObtained: marks,
      })
    );

    try {
      await api.post(`/examinations/${selectedExam._id}/results`, {
        results: resultsPayload,
      });
      alert("Results saved successfully!");
      setIsManageResultsOpen(false);
      setSelectedExam(null);
      setResults({});
    } catch (error) {
      console.error(
        "Error saving results:",
        error.response?.data?.message || error.message
      );
    }
  }, [selectedExam, results]);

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
          <h1 className="text-3xl font-bold">Examination Management</h1>
          <p className="text-muted-foreground">
            Schedule exams and manage student results
          </p>
        </div>
        <Dialog open={isAddExamOpen} onOpenChange={setIsAddExamOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Schedule Exam
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Schedule New Examination</DialogTitle>
              <DialogDescription>
                Fill in the details to schedule a new exam.
              </DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="space-y-2 col-span-2">
                <Label htmlFor="title">Exam Title</Label>
                <Input
                  id="title"
                  value={newExam.title}
                  onChange={(e) =>
                    setNewExam({ ...newExam, title: e.target.value })
                  }
                  placeholder="e.g., Mid-Term Examination"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="class">Class</Label>
                <Select
                  value={newExam.class}
                  onValueChange={(value) =>
                    setNewExam({ ...newExam, class: value })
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
                  value={newExam.section}
                  onValueChange={(value) =>
                    setNewExam({ ...newExam, section: value })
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
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  value={newExam.subject}
                  onChange={(e) =>
                    setNewExam({ ...newExam, subject: e.target.value })
                  }
                  placeholder="e.g., Physics"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-start text-left font-normal"
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {format(newExam.date, "PPP")}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={newExam.date}
                      onSelect={(date) => setNewExam({ ...newExam, date })}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
              <div className="space-y-2 col-span-2">
                <Label htmlFor="maxMarks">Maximum Marks</Label>
                <Input
                  id="maxMarks"
                  type="number"
                  value={newExam.maxMarks}
                  onChange={(e) =>
                    setNewExam({ ...newExam, maxMarks: e.target.value })
                  }
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddExamOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddExam}>Schedule Exam</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search and Filter */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" /> Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex-1">
            <Label htmlFor="search">Search Exams</Label>
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="search"
                placeholder="Search by title, class, or subject..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Exams Table */}
      <Card>
        <CardHeader>
          <CardTitle>
            Scheduled Examinations ({pagination.totalExams})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Exam Title</TableHead>
                <TableHead>Class</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Max Marks</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {exams.map((exam) => (
                <TableRow key={exam._id}>
                  <TableCell className="font-medium">{exam.title}</TableCell>
                  <TableCell>
                    {exam.class} - {exam.section}
                  </TableCell>
                  <TableCell>{exam.subject}</TableCell>
                  <TableCell>{format(new Date(exam.date), "PPP")}</TableCell>
                  <TableCell>{exam.maxMarks}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        new Date(exam.date) > new Date() ? "outline" : "default"
                      }
                    >
                      {new Date(exam.date) > new Date()
                        ? "Upcoming"
                        : "Completed"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openManageResults(exam)}
                      >
                        <FileText className="h-4 w-4 mr-2" />
                        Manage Results
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteExam(exam._id)}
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
            Showing {exams.length} of {pagination.totalExams} exams.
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

      {/* Manage Results Dialog */}
      <Dialog open={isManageResultsOpen} onOpenChange={setIsManageResultsOpen}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>Manage Results: {selectedExam?.title}</DialogTitle>
            <DialogDescription>
              Enter marks for students in {selectedExam?.class} -{" "}
              {selectedExam?.section} for the subject {selectedExam?.subject}.
              Maximum marks: {selectedExam?.maxMarks}.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4 max-h-[60vh] overflow-y-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student ID</TableHead>
                  <TableHead>Student Name</TableHead>
                  <TableHead>Marks Obtained</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {students.map((student) => (
                  <TableRow key={student._id}>
                    <TableCell>{student.studentId}</TableCell>
                    <TableCell>{student.name}</TableCell>
                    <TableCell>
                      <Input
                        type="number"
                        placeholder="Enter marks"
                        value={results[student._id] || ""}
                        onChange={(e) => {
                          const marks = e.target.value;
                          if (
                            marks === "" ||
                            (parseInt(marks) >= 0 &&
                              parseInt(marks) <= selectedExam.maxMarks)
                          ) {
                            setResults({ ...results, [student._id]: marks });
                          }
                        }}
                        max={selectedExam?.maxMarks}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsManageResultsOpen(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleSaveResults}>Save Results</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ExaminationManagement;

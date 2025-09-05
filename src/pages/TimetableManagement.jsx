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
import { Search, Plus, Edit, Trash2, Filter, Calendar } from "lucide-react";
import api from "../services/api";

const TimetableManagement = () => {
  const [timetable, setTimetable] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedClass, setSelectedClass] = useState("10th Grade"); // Default to a class
  const [selectedSection, setSelectedSection] = useState("A"); // Default to a section
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newEntry, setNewEntry] = useState({
    day: "Monday",
    timeSlot: "09:00 - 10:00",
    subject: "",
    teacher: "",
    class: "10th Grade",
    section: "A",
  });

  const daysOfWeek = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const timeSlots = [
    "09:00 - 10:00",
    "10:00 - 11:00",
    "11:00 - 12:00",
    "12:00 - 13:00",
    "14:00 - 15:00",
    "15:00 - 16:00",
  ];

  const fetchTimetable = useCallback(async () => {
    if (!selectedClass || !selectedSection) return;
    try {
      setLoading(true);
      // Corrected the API endpoint to match the backend route structure
      const response = await api.get(
        `/timetables/class/${selectedClass}/${selectedSection}`
      );
      if (response.data.success) {
        setTimetable(response.data.data || []);
      } else {
        console.error("Failed to fetch timetable:", response.data.message);
        setTimetable([]);
      }
    } catch (error) {
      console.error(
        "Error fetching timetable:",
        error.response?.data?.message || error.message
      );
      setTimetable([]);
    } finally {
      setLoading(false);
    }
  }, [selectedClass, selectedSection]);

  useEffect(() => {
    fetchTimetable();
  }, [fetchTimetable]);

  const handleAddEntry = useCallback(async () => {
    if (!newEntry.subject || !newEntry.teacher) {
      alert("Please fill in all fields.");
      return;
    }
    try {
      const entryWithClassInfo = {
        ...newEntry,
        class: selectedClass,
        section: selectedSection,
      };
      const response = await api.post("/timetables", entryWithClassInfo);
      if (response.data.success) {
        fetchTimetable();
        setIsAddDialogOpen(false);
        setNewEntry({
          day: "Monday",
          timeSlot: "09:00 - 10:00",
          subject: "",
          teacher: "",
          class: selectedClass,
          section: selectedSection,
        });
      } else {
        console.error("Failed to add timetable entry:", response.data.message);
      }
    } catch (error) {
      console.error(
        "Error adding timetable entry:",
        error.response?.data?.message || error.message
      );
    }
  }, [newEntry, fetchTimetable, selectedClass, selectedSection]);

  const handleDeleteEntry = useCallback(
    async (entryId) => {
      if (window.confirm("Are you sure you want to delete this entry?")) {
        try {
          const response = await api.delete(`/timetables/${entryId}`);
          if (response.data.success) {
            fetchTimetable();
          } else {
            console.error("Failed to delete entry:", response.data.message);
          }
        } catch (error) {
          console.error(
            "Error deleting entry:",
            error.response?.data?.message || error.message
          );
        }
      }
    },
    [fetchTimetable]
  );

  const getEntryForSlot = (day, timeSlot) => {
    return timetable.find(
      (entry) => entry.day === day && entry.timeSlot === timeSlot
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Timetable Management</h1>
          <p className="text-muted-foreground">
            Create and manage class schedules
          </p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Schedule Entry
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Schedule Entry</DialogTitle>
              <DialogDescription>
                Select a day, time slot, and enter the subject and teacher.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="day">Day of Week</Label>
                  <Select
                    value={newEntry.day}
                    onValueChange={(value) =>
                      setNewEntry({ ...newEntry, day: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {daysOfWeek.map((day) => (
                        <SelectItem key={day} value={day}>
                          {day}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timeSlot">Time Slot</Label>
                  <Select
                    value={newEntry.timeSlot}
                    onValueChange={(value) =>
                      setNewEntry({ ...newEntry, timeSlot: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {timeSlots.map((slot) => (
                        <SelectItem key={slot} value={slot}>
                          {slot}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  value={newEntry.subject}
                  onChange={(e) =>
                    setNewEntry({ ...newEntry, subject: e.target.value })
                  }
                  placeholder="e.g., Mathematics"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="teacher">Teacher</Label>
                <Input
                  id="teacher"
                  value={newEntry.teacher}
                  onChange={(e) =>
                    setNewEntry({ ...newEntry, teacher: e.target.value })
                  }
                  placeholder="e.g., Dr. John Smith"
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
              <Button onClick={handleAddEntry}>Add Entry</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" /> View Timetable For
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 items-end">
            <div>
              <Label htmlFor="class-filter">Class</Label>
              <Select value={selectedClass} onValueChange={setSelectedClass}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Select Class" />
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
              <Label htmlFor="section-filter">Section</Label>
              <Select
                value={selectedSection}
                onValueChange={setSelectedSection}
              >
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Select Section" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="A">Section A</SelectItem>
                  <SelectItem value="B">Section B</SelectItem>
                  <SelectItem value="C">Section C</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Timetable Grid */}
      <Card>
        <CardHeader>
          <CardTitle>
            Class Schedule: {selectedClass} - Section {selectedSection}
          </CardTitle>
          <CardDescription>
            Weekly timetable for the selected class.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table className="border">
                <TableHeader>
                  <TableRow>
                    <TableHead className="border w-[150px]">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" /> Day / Time
                      </div>
                    </TableHead>
                    {timeSlots.map((slot) => (
                      <TableHead key={slot} className="border text-center">
                        {slot}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {daysOfWeek.map((day) => (
                    <TableRow key={day}>
                      <TableHead className="font-bold border">{day}</TableHead>
                      {timeSlots.map((slot) => {
                        const entry = getEntryForSlot(day, slot);
                        return (
                          <TableCell
                            key={slot}
                            className="border p-2 h-24 align-top relative group"
                          >
                            {entry ? (
                              <div>
                                <p className="font-bold text-sm">
                                  {entry.subject}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  {entry.teacher}
                                </p>
                                <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-6 w-6 text-destructive hover:text-destructive"
                                    onClick={() => handleDeleteEntry(entry._id)}
                                  >
                                    <Trash2 className="h-3 w-3" />
                                  </Button>
                                </div>
                              </div>
                            ) : (
                              <div className="text-center text-muted-foreground text-xs">
                                -
                              </div>
                            )}
                          </TableCell>
                        );
                      })}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default TimetableManagement;

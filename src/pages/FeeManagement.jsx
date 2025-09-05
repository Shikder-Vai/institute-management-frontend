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
  Trash2,
  Filter,
  DollarSign,
  Calendar as CalendarIcon,
  CheckCircle,
  XCircle,
  Clock,
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../components/ui/popover";
import { Calendar } from "../components/ui/calendar";
import { format } from "date-fns";
import api from "../services/api";

const FeeManagement = () => {
  const [invoices, setInvoices] = useState([]);
  const [students, setStudents] = useState([]);
  const [filters, setFilters] = useState({
    search: "",
    class: "all",
    status: "all",
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState({
    totalPages: 1,
    totalInvoices: 0,
  });
  const [loading, setLoading] = useState(true);
  const [isAddInvoiceOpen, setIsAddInvoiceOpen] = useState(false);
  const [isRecordPaymentOpen, setIsRecordPaymentOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [newInvoice, setNewInvoice] = useState({
    student: "",
    title: "Monthly Tuition Fee",
    amount: "",
    dueDate: new Date(),
  });
  const [paymentDetails, setPaymentDetails] = useState({
    amountPaid: "",
    paymentMethod: "Cash",
    transactionId: "",
  });

  const fetchInvoices = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        page: currentPage,
        limit: 10,
        ...filters,
      });
      const response = await api.get(`/fees?${params.toString()}`);
      if (response.data.success) {
        setInvoices(response.data.data.invoices || []);
        setPagination(
          response.data.data.pagination || { totalPages: 1, totalInvoices: 0 }
        );
      }
    } catch (error) {
      console.error("Error fetching invoices:", error);
    } finally {
      setLoading(false);
    }
  }, [currentPage, filters]);

  const fetchStudents = async () => {
    try {
      const response = await api.get("/students?limit=500"); // Fetch a list of students for the dropdown
      if (response.data.success) {
        setStudents(response.data.data.students || []);
      }
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  };

  useEffect(() => {
    fetchInvoices();
  }, [fetchInvoices]);

  useEffect(() => {
    if (isAddInvoiceOpen) {
      fetchStudents();
    }
  }, [isAddInvoiceOpen]);

  const handleAddInvoice = useCallback(async () => {
    if (!newInvoice.student || !newInvoice.title || !newInvoice.amount) {
      alert("Please fill all required fields.");
      return;
    }
    try {
      await api.post("/fees", {
        ...newInvoice,
        dueDate: format(newInvoice.dueDate, "yyyy-MM-dd"),
      });
      fetchInvoices();
      setIsAddInvoiceOpen(false);
      setNewInvoice({
        student: "",
        title: "Monthly Tuition Fee",
        amount: "",
        dueDate: new Date(),
      });
    } catch (error) {
      console.error(
        "Error adding invoice:",
        error.response?.data?.message || error.message
      );
    }
  }, [newInvoice, fetchInvoices]);

  const handleRecordPayment = useCallback(async () => {
    if (!selectedInvoice || !paymentDetails.amountPaid) {
      alert("Please enter the amount paid.");
      return;
    }
    try {
      await api.post(`/fees/payment`, {
        invoiceId: selectedInvoice._id,
        ...paymentDetails,
      });
      fetchInvoices();
      setIsRecordPaymentOpen(false);
      setSelectedInvoice(null);
      setPaymentDetails({
        amountPaid: "",
        paymentMethod: "Cash",
        transactionId: "",
      });
    } catch (error) {
      console.error(
        "Error recording payment:",
        error.response?.data?.message || error.message
      );
    }
  }, [selectedInvoice, paymentDetails, fetchInvoices]);

  const handleDeleteInvoice = useCallback(
    async (invoiceId) => {
      if (window.confirm("Are you sure you want to delete this invoice?")) {
        try {
          await api.delete(`/fees/${invoiceId}`);
          fetchInvoices();
        } catch (error) {
          console.error("Error deleting invoice:", error);
        }
      }
    },
    [fetchInvoices]
  );

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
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
          <h1 className="text-3xl font-bold">Fee Management</h1>
          <p className="text-muted-foreground">
            Create invoices and track student payments
          </p>
        </div>
        <Dialog open={isAddInvoiceOpen} onOpenChange={setIsAddInvoiceOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create Invoice
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Create New Fee Invoice</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="student">Student</Label>
                <Select
                  value={newInvoice.student}
                  onValueChange={(value) =>
                    setNewInvoice({ ...newInvoice, student: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a student" />
                  </SelectTrigger>
                  <SelectContent>
                    {students.map((student) => (
                      <SelectItem key={student._id} value={student._id}>
                        {student.name} ({student.studentId})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="title">Invoice Title</Label>
                <Input
                  id="title"
                  value={newInvoice.title}
                  onChange={(e) =>
                    setNewInvoice({ ...newInvoice, title: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="amount">Amount (USD)</Label>
                <Input
                  id="amount"
                  type="number"
                  value={newInvoice.amount}
                  onChange={(e) =>
                    setNewInvoice({ ...newInvoice, amount: e.target.value })
                  }
                  placeholder="e.g., 500"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dueDate">Due Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-full justify-start text-left font-normal"
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {format(newInvoice.dueDate, "PPP")}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={newInvoice.dueDate}
                      onSelect={(date) =>
                        setNewInvoice({ ...newInvoice, dueDate: date })
                      }
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setIsAddInvoiceOpen(false)}
              >
                Cancel
              </Button>
              <Button onClick={handleAddInvoice}>Create Invoice</Button>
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
              <Label htmlFor="search">Search Student</Label>
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="search"
                  placeholder="Search by name or student ID..."
                  value={filters.search}
                  onChange={(e) => handleFilterChange("search", e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="class-filter">Class</Label>
              <Select
                value={filters.class}
                onValueChange={(value) => handleFilterChange("class", value)}
              >
                <SelectTrigger className="w-40">
                  <SelectValue />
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
              <Label htmlFor="status-filter">Payment Status</Label>
              <Select
                value={filters.status}
                onValueChange={(value) => handleFilterChange("status", value)}
              >
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="Pending">Pending</SelectItem>
                  <SelectItem value="Paid">Paid</SelectItem>
                  <SelectItem value="Overdue">Overdue</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Invoices Table */}
      <Card>
        <CardHeader>
          <CardTitle>Fee Invoices ({pagination.totalInvoices})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>Invoice Title</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Amount Paid</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.map((invoice) => (
                <TableRow key={invoice._id}>
                  <TableCell>
                    <div className="font-medium">{invoice.student?.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {invoice.student?.studentId}
                    </div>
                  </TableCell>
                  <TableCell>{invoice.title}</TableCell>
                  <TableCell>${invoice.amount.toFixed(2)}</TableCell>
                  <TableCell>${(invoice.amountPaid || 0).toFixed(2)}</TableCell>
                  <TableCell>
                    {format(new Date(invoice.dueDate), "PPP")}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        invoice.status === "Paid"
                          ? "default"
                          : invoice.status === "Overdue"
                          ? "destructive"
                          : "secondary"
                      }
                    >
                      {invoice.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      {invoice.status !== "Paid" && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setSelectedInvoice(invoice);
                            setPaymentDetails({
                              ...paymentDetails,
                              amountPaid:
                                invoice.amount - (invoice.amountPaid || 0),
                            });
                            setIsRecordPaymentOpen(true);
                          }}
                        >
                          <DollarSign className="h-4 w-4 mr-2" />
                          Record Payment
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteInvoice(invoice._id)}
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
            Showing {invoices.length} of {pagination.totalInvoices} invoices.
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

      {/* Record Payment Dialog */}
      <Dialog open={isRecordPaymentOpen} onOpenChange={setIsRecordPaymentOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Record Payment</DialogTitle>
            <DialogDescription>
              For invoice to {selectedInvoice?.student?.name} (
              {selectedInvoice?.title})
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label>Total Due</Label>
              <Input
                value={`$${(
                  selectedInvoice?.amount - (selectedInvoice?.amountPaid || 0)
                ).toFixed(2)}`}
                disabled
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="amountPaid">Amount Paid</Label>
              <Input
                id="amountPaid"
                type="number"
                value={paymentDetails.amountPaid}
                onChange={(e) =>
                  setPaymentDetails({
                    ...paymentDetails,
                    amountPaid: e.target.value,
                  })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="paymentMethod">Payment Method</Label>
              <Select
                value={paymentDetails.paymentMethod}
                onValueChange={(value) =>
                  setPaymentDetails({ ...paymentDetails, paymentMethod: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Cash">Cash</SelectItem>
                  <SelectItem value="Credit Card">Credit Card</SelectItem>
                  <SelectItem value="Bank Transfer">Bank Transfer</SelectItem>
                  <SelectItem value="Online Payment">Online Payment</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="transactionId">Transaction ID (Optional)</Label>
              <Input
                id="transactionId"
                value={paymentDetails.transactionId}
                onChange={(e) =>
                  setPaymentDetails({
                    ...paymentDetails,
                    transactionId: e.target.value,
                  })
                }
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsRecordPaymentOpen(false)}
            >
              Cancel
            </Button>
            <Button onClick={handleRecordPayment}>Save Payment</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default FeeManagement;

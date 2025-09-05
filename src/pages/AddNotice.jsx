import React, { useState, useCallback } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Plus } from "lucide-react";
import api from "../services/api";

const AddNotice = ({ fetchNotices }) => {
  const [isAddNoticeOpen, setIsAddNoticeOpen] = useState(false);
  const [newNotice, setNewNotice] = useState({
    title: "",
    content: "",
    category: "General",
    priority: "Normal",
    targetRoles: [],
  });

  const handleAddNotice = useCallback(
    async (noticeData) => {
      if (!noticeData.title || !noticeData.content) {
        alert("Please fill in Title and Content.");
        return;
      }
      try {
        await api.post("/communications/notices", noticeData);
        fetchNotices();
        setIsAddNoticeOpen(false);
        setNewNotice({
          title: "",
          content: "",
          category: "General",
          priority: "Normal",
          targetRoles: [],
        });
      } catch (error) {
        console.error(
          "Error adding notice:",
          error.response?.data?.message || error.message
        );
      }
    },
    [fetchNotices]
  );

  return (
    <Dialog open={isAddNoticeOpen} onOpenChange={setIsAddNoticeOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Create Notice
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Create New Notice</DialogTitle>
          <DialogDescription>
            This notice will be visible to the selected roles.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={newNotice.title}
              onChange={(e) =>
                setNewNotice({ ...newNotice, title: e.target.value })
              }
              placeholder="e.g., Holiday Announcement"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="content">Content</Label>
            <Textarea
              id="content"
              value={newNotice.content}
              onChange={(e) =>
                setNewNotice({ ...newNotice, content: e.target.value })
              }
              placeholder="Enter the notice details here..."
              rows={5}
            />
          </div>
          {/* Additional fields like category, priority, roles would go here */}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setIsAddNoticeOpen(false)}>
            Cancel
          </Button>
          <Button onClick={() => handleAddNotice(newNotice)}>
            Post Notice
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default AddNotice;

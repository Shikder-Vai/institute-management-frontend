import React, { useCallback } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Bell, Eye, Trash2 } from "lucide-react";
import { format } from "date-fns";
import api from "../services/api";

const NoticeList = ({ notices, totalNotices, fetchNotices, user }) => {
  const handleDeleteNotice = useCallback(
    async (noticeId) => {
      if (window.confirm("Are you sure you want to archive this notice?")) {
        try {
          await api.delete(`/communications/notices/${noticeId}`);
          fetchNotices();
        } catch (error) {
          console.error("Error deleting notice:", error);
        }
      }
    },
    [fetchNotices]
  );

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case "High":
        return "destructive";
      case "Normal":
        return "default";
      case "Low":
        return "secondary";
      default:
        return "outline";
    }
  };

  return (
    <div className="space-y-4 pt-4">
      <h2 className="text-2xl font-semibold">Notice Board ({totalNotices})</h2>
      {notices.length > 0 ? (
        notices.map((notice) => (
          <Card key={notice._id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Bell className="h-5 w-5 text-primary" />
                    {notice.title}
                  </CardTitle>
                  <CardDescription>
                    Posted by {notice.createdBy?.firstName}{" "}
                    {notice.createdBy?.lastName} on{" "}
                    {format(new Date(notice.publishDate), "PPP")}
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={getPriorityBadge(notice.priority)}>
                    {notice.priority}
                  </Badge>
                  <Badge variant="outline">{notice.category}</Badge>
                  {user?.role === "admin" && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteNotice(notice._id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-700 whitespace-pre-wrap">
                {notice.content}
              </p>
              <div className="mt-4 flex justify-between items-center text-xs text-muted-foreground">
                <div>
                  Visible to:{" "}
                  {notice.targetRoles
                    .map((r) => r.charAt(0).toUpperCase() + r.slice(1))
                    .join(", ")}
                </div>
                <div>
                  <Eye className="h-3 w-3 inline-block mr-1" />
                  {notice.readBy.length} views
                </div>
              </div>
            </CardContent>
          </Card>
        ))
      ) : (
        <Card>
          <CardContent className="py-10 text-center text-muted-foreground">
            No notices found for the selected filters.
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default NoticeList;

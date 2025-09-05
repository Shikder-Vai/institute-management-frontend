import React from "react";
import { Button } from "../components/ui/button";
import { Textarea } from "../components/ui/textarea";
import { Dialog, DialogContent, DialogTrigger } from "../components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";
import {
  MoreVertical,
  Edit,
  Trash2,
  CheckCheck,
  Check,
  Paperclip,
} from "lucide-react";
import { format } from "date-fns";

const MessageArea = ({
  messages,
  user,
  editingMessage,
  setEditingMessage,
  handleEditMessage,
  handleDeleteMessage,
}) => {
  return (
    <div className="flex-1 p-4 overflow-y-auto space-y-4">
      {messages.map((msg) => (
        <div
          key={msg._id}
          className={`flex ${
            msg.sender._id === user._id ? "justify-end" : "justify-start"
          }`}
        >
          <div
            className={`group relative max-w-xs lg:max-w-md p-3 rounded-lg ${
              msg.sender._id === user._id
                ? "bg-blue-500 text-white"
                : "bg-gray-200"
            }`}
          >
            {msg.sender._id === user._id && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-0 right-0 h-6 w-6 opacity-0 group-hover:opacity-100"
                  >
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onClick={() => setEditingMessage(msg)}>
                    <Edit className="mr-2 h-4 w-4" />
                    Edit
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => handleDeleteMessage(msg._id)}
                    className="text-destructive"
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
            {editingMessage?._id === msg._id ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleEditMessage(editingMessage._id, editingMessage.content);
                }}
                className="flex flex-col gap-2"
              >
                <Textarea
                  value={editingMessage.content}
                  onChange={(e) =>
                    setEditingMessage({
                      ...editingMessage,
                      content: e.target.value,
                    })
                  }
                  className="bg-white text-black"
                  autoFocus
                />
                <div className="flex justify-end gap-2">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setEditingMessage(null)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" size="sm">
                    Save
                  </Button>
                </div>
              </form>
            ) : (
              <div>
                {msg.content && <p>{msg.content}</p>}
                {msg.attachment && (
                  <div className="mt-2">
                    {msg.attachment.mimetype?.startsWith("image/") ? (
                      <Dialog>
                        <DialogTrigger asChild>
                          <img
                            src={msg.attachment.url}
                            alt={msg.attachment.filename}
                            className="max-w-full h-auto rounded-md cursor-pointer"
                          />
                        </DialogTrigger>
                        <DialogContent className="max-w-3xl">
                          <img
                            src={msg.attachment.url}
                            alt={msg.attachment.filename}
                            className="max-w-full h-auto rounded-md"
                          />
                        </DialogContent>
                      </Dialog>
                    ) : (
                      <a
                        href={msg.attachment.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 p-2 bg-gray-100 dark:bg-gray-700 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600"
                      >
                        <Paperclip className="h-4 w-4" />
                        <span className="text-sm underline">
                          {msg.attachment.filename}
                        </span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            )}
            <div className="flex items-end justify-end gap-2 mt-1">
              <p
                className={`text-xs ${
                  msg.sender._id === user._id
                    ? "text-blue-200"
                    : "text-gray-500"
                }`}
              >
                {format(new Date(msg.createdAt), "p")}
              </p>
              {msg.sender._id === user._id && (
                <div>
                  {msg.readBy.length > 0 ? (
                    <CheckCheck className="h-4 w-4 text-blue-200" />
                  ) : (
                    <Check className="h-4 w-4 text-blue-200" />
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MessageArea;

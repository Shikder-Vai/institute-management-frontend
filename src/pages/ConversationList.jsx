import React, { useState, useCallback } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { UserPlus } from "lucide-react";
import api from "../services/api";

const ConversationList = ({
  conversations,
  selectedConversation,
  handleSelectConversation,
  onlineUsers,
  onConversationCreated,
  user,
}) => {
  const [isNewConvoOpen, setIsNewConvoOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);

  const handleSearchUsers = useCallback(
    async (query) => {
      if (query.length < 2) {
        setSearchResults([]);
        return;
      }
      try {
        setSearchLoading(true);
        const response = await api.get(`/users/search?q=${query}`);
        if (response.data.success) {
          setSearchResults(
            response.data.data.filter((u) => u._id !== user._id)
          );
        }
      } catch (error) {
        console.error("Error searching users:", error);
      } finally {
        setSearchLoading(false);
      }
    },
    [user._id]
  );

  const handleCreateConversation = async (participantId) => {
    try {
      const response = await api.post("/communications/conversations", {
        participantIds: [participantId],
      });
      if (response.data.success) {
        setIsNewConvoOpen(false);
        onConversationCreated(response.data.data);
        handleSelectConversation(response.data.data);
      }
    } catch (error) {
      console.error("Error creating conversation:", error);
    }
  };

  const onSearchChange = useCallback(
    (e) => {
      setSearchQuery(e.target.value);
      handleSearchUsers(e.target.value);
    },
    [handleSearchUsers]
  );

  return (
    <div className="w-1/3 border-r">
      <div className="p-4 border-b flex justify-between items-center">
        <h3 className="text-lg font-semibold">Conversations</h3>
        <Dialog open={isNewConvoOpen} onOpenChange={setIsNewConvoOpen}>
          <DialogTrigger asChild>
            <Button variant="ghost" size="sm">
              <UserPlus className="h-4 w-4" /> New
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>New Conversation</DialogTitle>
              <DialogDescription>
                Search for a user to start a conversation.
              </DialogDescription>
            </DialogHeader>
            <div className="py-4">
              <Input
                placeholder="Search by name or email..."
                value={searchQuery}
                onChange={onSearchChange}
              />
              <div className="mt-4 space-y-2 max-h-60 overflow-y-auto">
                {searchLoading && (
                  <p className="text-sm text-muted-foreground">Searching...</p>
                )}
                {searchResults.map((foundUser) => (
                  <div
                    key={foundUser._id}
                    className="flex items-center justify-between p-2 rounded-md hover:bg-gray-100"
                  >
                    <div>
                      <p className="font-medium">
                        {foundUser.firstName} {foundUser.lastName}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {foundUser.email}
                      </p>
                    </div>
                    <Button
                      size="sm"
                      onClick={() => handleCreateConversation(foundUser._id)}
                    >
                      Message
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      <div className="overflow-y-auto h-[calc(75vh-60px)]">
        {conversations.map((convo) => {
          const otherParticipant = convo.participants.find(
            (p) => p._id !== user._id
          );
          return (
            <div
              key={convo._id}
              className={`p-4 cursor-pointer hover:bg-gray-50 ${
                selectedConversation?._id === convo._id ? "bg-blue-50" : ""
              }`}
              onClick={() => handleSelectConversation(convo)}
            >
              <div className="flex items-center justify-between">
                <p className="font-semibold">
                  {otherParticipant?.firstName} {otherParticipant?.lastName}
                </p>
                {onlineUsers.has(otherParticipant?._id) && (
                  <div
                    className="w-2.5 h-2.5 bg-green-500 rounded-full"
                    title="Online"
                  ></div>
                )}
              </div>
              <p className="text-sm text-muted-foreground truncate">
                {convo.lastMessage?.content || "No messages yet"}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ConversationList;

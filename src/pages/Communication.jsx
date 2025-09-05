import React, { useState, useEffect, useCallback } from "react";
import { Card, CardHeader } from "../components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../components/ui/tabs";
import { MessageSquare, Bell } from "lucide-react";
import api from "../services/api";
import socket from "../services/socket";
import { useAuth } from "../hooks/useAuth";

import AddNotice from "./AddNotice";
import NoticeFilters from "./NoticeFilters";
import NoticeList from "./NoticeList";
import Pagination from "./Pagination";
import ConversationList from "./ConversationList";
import MessageArea from "./MessageArea";
import MessageInput from "./MessageInput";
import { NoticeSkeleton, ChatSkeleton } from "./SkeletonLoader";

//#region NoticeBoard Component
const NoticeBoard = () => {
  const { user } = useAuth();
  const [notices, setNotices] = useState([]);
  const [filters, setFilters] = useState({
    search: "",
    category: "all",
    priority: "all",
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState({ totalPages: 1, total: 0 });
  const [loading, setLoading] = useState(true);

  const fetchNotices = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        page: currentPage,
        limit: 10,
        search: filters.search,
        ...(filters.category !== "all" && { category: filters.category }),
        ...(filters.priority !== "all" && { priority: filters.priority }),
      });
      const response = await api.get(
        `/communications/notices?${params.toString()}`
      );
      if (response.data.success) {
        setNotices(response.data.data.notices || []);
        setPagination(
          response.data.data.pagination || { totalPages: 1, total: 0 }
        );
      }
    } catch (error) {
      console.error("Error fetching notices:", error);
    } finally {
      setLoading(false);
    }
  }, [currentPage, filters]);

  useEffect(() => {
    fetchNotices();
  }, [
    currentPage,
    filters.search,
    filters.category,
    filters.priority,
    fetchNotices,
  ]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setCurrentPage(1); // Reset to first page on filter change
  };

  if (loading) {
    return <NoticeSkeleton />;
  }

  return (
    <div className="space-y-6">
      {user?.role === "admin" && <AddNotice fetchNotices={fetchNotices} />}
      <NoticeFilters filters={filters} onFilterChange={handleFilterChange} />
      <NoticeList
        notices={notices}
        totalNotices={pagination.total}
        fetchNotices={fetchNotices}
        user={user}
      />
      {pagination.totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={pagination.totalPages}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  );
};

//#endregion

//#region DirectMessages Component
const DirectMessages = () => {
  const { user } = useAuth();
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [attachment, setAttachment] = useState(null); // Stays here as it's tied to the input
  const [typingUsers, setTypingUsers] = useState({});
  const typingTimeoutRef = React.useRef(null);
  const [editingMessage, setEditingMessage] = useState(null); // { _id, content }
  const [onlineUsers, setOnlineUsers] = useState(new Set());
  const lastMessageRef = React.useRef(null);

  useEffect(() => {
    // Effect for initial connection and fetching conversations
    const getInitialConversations = async () => {
      try {
        setLoading(true);
        const response = await api.get("/communications/conversations");
        if (response.data.success) {
          setConversations(response.data.data || []);
        }
      } catch (error) {
        console.error("Error fetching conversations:", error);
      } finally {
        setLoading(false);
      }
    };
    getInitialConversations();

    socket.auth = { token: localStorage.getItem("token") };
    socket.connect();

    return () => {
      socket.disconnect();
    };
  }, []);

  useEffect(() => {
    // Effect for handling incoming messages and read receipts
    const handleNewMessage = (message) => {
      if (selectedConversation?._id === message.conversation) {
        if (document.hasFocus()) {
          socket.emit("markAsRead", {
            conversationId: selectedConversation._id,
          });
        }
        setMessages((prevMessages) => [...prevMessages, message]);
      }
      setConversations((prevConvos) =>
        prevConvos.map((convo) =>
          convo._id === message.conversation
            ? { ...convo, lastMessage: message }
            : convo
        )
      );
    };

    const handleMessagesRead = ({ conversationId, readByUserId }) => {
      if (selectedConversation?._id === conversationId) {
        setMessages((prevMessages) =>
          prevMessages.map((msg) => {
            if (
              msg.sender._id === user._id &&
              !msg.readBy.includes(readByUserId)
            ) {
              return { ...msg, readBy: [...msg.readBy, readByUserId] };
            }
            return msg;
          })
        );
      }
    };

    socket.on("newMessage", handleNewMessage);
    socket.on("messagesRead", handleMessagesRead);

    return () => {
      socket.off("newMessage", handleNewMessage);
      socket.off("messagesRead", handleMessagesRead);
    };
  }, [selectedConversation, user._id]);

  useEffect(() => {
    // Effect for handling message edits and deletions
    const handleMessageUpdated = (updatedMessage) => {
      if (selectedConversation?._id === updatedMessage.conversation) {
        setMessages((prev) =>
          prev.map((msg) =>
            msg._id === updatedMessage._id ? updatedMessage : msg
          )
        );
      }
    };

    const handleMessageDeleted = ({ messageId, conversationId }) => {
      if (selectedConversation?._id === conversationId) {
        setMessages((prev) => prev.filter((msg) => msg._id !== messageId));
      }
    };

    socket.on("messageUpdated", handleMessageUpdated);
    socket.on("messageDeleted", handleMessageDeleted);

    return () => {
      socket.on("messageUpdated", handleMessageUpdated);
      socket.on("messageDeleted", handleMessageDeleted);
    };
  }, [selectedConversation?._id]);

  useEffect(() => {
    // Effect for handling user presence (online/offline)
    const handleOnlineUsers = (users) => setOnlineUsers(new Set(users));
    const handleUserOnline = (userId) =>
      setOnlineUsers((prev) => new Set(prev).add(userId));
    const handleUserOffline = (userId) => {
      setOnlineUsers((prev) => {
        const newOnlineUsers = new Set(prev);
        newOnlineUsers.delete(userId);
        return newOnlineUsers;
      });
    };

    socket.on("onlineUsers", handleOnlineUsers);
    socket.on("userBecameOnline", handleUserOnline);
    socket.on("userBecameOffline", handleUserOffline);

    return () => {
      socket.off("onlineUsers", handleOnlineUsers);
      socket.off("userBecameOnline", handleUserOnline);
      socket.off("userBecameOffline", handleUserOffline);
    };
  }, []);

  const fetchMessages = useCallback(async (conversationId) => {
    try {
      const response = await api.get(
        `/communications/conversations/${conversationId}`
      );
      if (response.data.success) {
        setMessages(response.data.data.messages || []);
      }
    } catch (error) {
      console.error("Error fetching messages:", error);
    }
  }, []);

  const handleSelectConversation = useCallback(
    (conversation) => {
      setSelectedConversation(conversation);
      setTypingUsers({});
      fetchMessages(conversation._id);
    },
    [fetchMessages, setSelectedConversation, setTypingUsers]
  );

  useEffect(() => {
    // Scroll to the last message when messages change
    if (lastMessageRef.current) {
      lastMessageRef.current.scrollIntoView({ behavior: "smooth" });
    }
    // Mark messages as read when conversation is selected and window is focused
    if (selectedConversation && document.hasFocus()) {
      socket.emit("markAsRead", { conversationId: selectedConversation._id });
    }
  }, [messages, selectedConversation]);

  useEffect(() => {
    // Effect for handling typing indicators
    const handleUserStartedTyping = ({ conversationId, user: typingUser }) => {
      if (selectedConversation?._id === conversationId) {
        setTypingUsers((prev) => ({ ...prev, [typingUser._id]: typingUser }));
      }
    };

    const handleUserStoppedTyping = ({ conversationId, user: typingUser }) => {
      if (selectedConversation?._id === conversationId) {
        setTypingUsers((prev) => {
          const newTypingUsers = { ...prev };
          delete newTypingUsers[typingUser._id];
          return newTypingUsers;
        });
      }
    };
    socket.on("userStartedTyping", handleUserStartedTyping);
    socket.on("userStoppedTyping", handleUserStoppedTyping);
    return () => {
      socket.off("userStartedTyping", handleUserStartedTyping);
      socket.off("userStoppedTyping", handleUserStoppedTyping);
    };
  }, [selectedConversation?._id]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedConversation) return;

    try {
      let attachmentData = null;
      if (attachment) {
        const formData = new FormData();
        formData.append("file", attachment);

        // Upload the file to the server
        const uploadResponse = await api.post("/uploads", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });

        if (uploadResponse.data.success) {
          attachmentData = uploadResponse.data.data; // { url, filename, mimetype }
        } else {
          throw new Error("File upload failed");
        }
      }

      // The message payload to be sent to the backend
      const payload = {
        recipientId: selectedConversation.participants.find(
          (p) => p._id !== user._id
        )?._id,
        content: newMessage,
        attachment: attachmentData,
      };

      // Emit the message via WebSocket instead of a POST request
      socket.emit("sendMessage", payload, (ack) => {
        // The server can send an acknowledgement with the saved message
        if (ack.success) {
          // Also update the last message in the conversation list
          setConversations((prevConvos) =>
            prevConvos.map((convo) =>
              convo._id === selectedConversation._id
                ? { ...convo, lastMessage: ack.data }
                : convo
            )
          );
          setMessages((prevMessages) => [...prevMessages, ack.data]);
          socket.emit("stopTyping", {
            conversationId: selectedConversation._id,
          });
          setNewMessage("");
          setAttachment(null);
        }
      });
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAttachment(file);
    }
  };

  const handleTyping = (e) => {
    setNewMessage(e.target.value);

    if (!socket.connected) return;

    // If it's the first keypress, emit startTyping
    if (!typingTimeoutRef.current) {
      socket.emit("startTyping", { conversationId: selectedConversation._id });
    }

    // Clear previous timeout and set a new one
    clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => {
      socket.emit("stopTyping", { conversationId: selectedConversation._id });
      typingTimeoutRef.current = null;
    }, 2000); // User is considered "stopped" after 2 seconds of inactivity
  };

  const handleEditMessage = (messageId, newContent) => {
    socket.emit("editMessage", { messageId, newContent }, (ack) => {
      if (ack.success) {
        setEditingMessage(null); // Exit editing mode
      } else {
        console.error("Failed to edit message:", ack.error);
      }
    });
  };

  const handleDeleteMessage = (messageId) => {
    if (window.confirm("Are you sure you want to delete this message?")) {
      socket.emit("deleteMessage", { messageId });
    }
  };

  const handleConversationCreated = (newConversation) => {
    // Add the new conversation to the list without a full refetch
    setConversations((prev) => [newConversation, ...prev]);
  };

  if (loading) {
    return <ChatSkeleton />;
  }

  return (
    <Card className="mt-6">
      <div className="flex h-[75vh]">
        <ConversationList
          conversations={conversations}
          selectedConversation={selectedConversation}
          handleSelectConversation={handleSelectConversation}
          onlineUsers={onlineUsers}
          onConversationCreated={handleConversationCreated}
          user={user}
        />

        {/* Message Area */}
        <div className="w-2/3 flex flex-col">
          {selectedConversation ? (
            <>
              <div className="p-4 border-b">
                <h3 className="text-lg font-semibold">
                  {
                    selectedConversation.participants.find(
                      (p) => p._id !== user._id
                    )?.firstName
                  }{" "}
                  {
                    selectedConversation.participants.find(
                      (p) => p._id !== user._id
                    )?.lastName
                  }
                </h3>
              </div>
              <MessageArea
                messages={messages}
                user={user}
                editingMessage={editingMessage}
                setEditingMessage={setEditingMessage}
                handleEditMessage={handleEditMessage}
                handleDeleteMessage={handleDeleteMessage}
              />
              <MessageInput
                newMessage={newMessage}
                handleTyping={handleTyping}
                handleSendMessage={handleSendMessage}
                attachment={attachment}
                handleFileSelect={handleFileSelect}
                typingUsers={typingUsers}
              />
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-muted-foreground">
              <p>Select a conversation to start messaging</p>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};

const Communication = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Communications</h1>
          <p className="text-muted-foreground">
            View announcements and send direct messages
          </p>
        </div>
      </div>

      <Tabs defaultValue="notices" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="notices">
            <Bell className="h-4 w-4 mr-2" />
            Notice Board
          </TabsTrigger>
          <TabsTrigger value="messages">
            <MessageSquare className="h-4 w-4 mr-2" />
            Direct Messages
          </TabsTrigger>
        </TabsList>
        <TabsContent value="notices">
          <NoticeBoard />
        </TabsContent>
        <TabsContent value="messages">
          <DirectMessages />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Communication;

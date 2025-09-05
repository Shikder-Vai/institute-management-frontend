import React from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Send, Paperclip } from "lucide-react";

const MessageInput = ({
  newMessage,
  handleTyping,
  handleSendMessage,
  attachment,
  handleFileSelect,
  typingUsers,
}) => {
  const fileInputRef = React.useRef(null);

  return (
    <>
      <div className="h-6 px-4">
        {Object.values(typingUsers).length > 0 && (
          <div className="text-sm text-muted-foreground italic animate-pulse">
            {Object.values(typingUsers)
              .map((u) => u.firstName)
              .join(", ")}
            {Object.values(typingUsers).length > 1 ? " are" : " is"} typing...
          </div>
        )}
      </div>
      <div className="p-4 border-t">
        <form onSubmit={handleSendMessage} className="flex gap-2">
          <Input
            type="file"
            ref={fileInputRef}
            className="hidden"
            onChange={handleFileSelect}
          />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => fileInputRef.current.click()}
          >
            <Paperclip className="h-5 w-5" />
          </Button>
          <Input
            value={newMessage}
            onChange={handleTyping}
            placeholder="Type a message..."
            autoComplete="off"
          />
          <Button type="submit" disabled={!newMessage.trim() && !attachment}>
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </>
  );
};

export default MessageInput;

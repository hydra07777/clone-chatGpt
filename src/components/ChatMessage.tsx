import React from "react";
import { Message } from "../App";

const ChatMessage: React.FC<Message> = ({ sender, text }) => {
  return (
    <div className={`message ${sender}`}>
      <strong>{sender === "user" ? "Vous" : "Bot"}:</strong> {text}
    </div>
  );
};

export default ChatMessage;

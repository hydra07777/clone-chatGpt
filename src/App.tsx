import React, { useEffect, useState } from "react";
import "./App.css";
import {
  GptLogo,
  PlusIcon,
  SearchIcon,
  LibraryIcon,
} from "./components/GptIcons";
import ChatMessage from "./components/ChatMessage";
import { log } from "console";

export interface Message {
  id: number;
  conversion_id: number;
  sender: string;
  text: string;
}
interface Conversation {
  id: number;
  title: string;
}

const App: React.FC = () => {
  const [conversation, setConversation] = useState<Conversation[]>([]);
  const [selectedCon, setSelectedCon] = useState<any>();
  const [message, setMessage] = useState<Message[]>([]);
  const [title, setTitle] = useState<string>("");
  const [newPrompt, setNewPrompt] = useState("");
  const [uMessages, setUMessages] = useState<Message[]>([]);
  const [uCon, setUCon] = useState<Conversation[]>([]);

  const conver: Conversation[] = [
    {
      id: 1,
      title: "apprendre le js",
    },
    {
      id: 2,
      title: "voir le monde",
    },
    {
      id: 3,
      title: "rire dans le malheur",
    },
    {
      id: 4,
      title: "apprendre le js",
    },
    {
      id: 5,
      title: "apprendre le js",
    },
  ];

  const messsages: Message[] = [
    {
      id: 1,
      conversion_id: 1,
      sender: "user",
      text: "bonjour",
    },
    {
      id: 2,
      conversion_id: 1,
      sender: "bot",
      text: "bonjour comment je peux vous aider ?",
    },
    {
      id: 3,
      conversion_id: 1,
      sender: "user",
      text: "aide moi a apprendre le js",
    },
    {
      id: 4,
      conversion_id: 1,
      sender: "bot",
      text: "d'accord allons y fvgjj, sfhhfjjfs, sd dhfu dnhdsdndjf",
    },
    {
      id: 5,
      conversion_id: 2,
      sender: "user",
      text: "j'ai un avion",
    },
  ];

  useEffect(() => {
    setConversation(conver);
    setUMessages(messsages);
    setUCon(conver);
    console.log(conversation);
  }, []);

  useEffect(() => {
    const updateMessage = uMessages.filter(
      (mess) => mess.conversion_id === selectedCon
    );
    const updateTitle = uCon.find((con) => con.id === selectedCon);
    console.log(updateTitle);
    setTitle(updateTitle?.title || "");
    setMessage(updateMessage);
    //console.log(uCon);
  }, [selectedCon, uMessages, uCon]);

  useEffect(() => {
    console.log("changement");
  }, [messsages]);

  const handlePromptChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setNewPrompt(e.target.value);
  };

  const handleSendMessage = () => {
    const isNewConversation = !selectedCon;

    if (isNewConversation) {
      const newConversation: Conversation = {
        id: uCon.length + 1,
        title: newPrompt,
      };
      const ids = uMessages.length + 1;
      const nMessage: Message = {
        id: ids,
        conversion_id: newConversation.id,
        sender: "user",
        text: newPrompt,
      };

      const botMessage: Message = {
        id: ids + 1,
        conversion_id: newConversation.id,
        sender: "bot",
        text: "Probleme au niveau du server",
      };
      setUCon([...uCon, newConversation]);
      setUMessages([...uMessages, nMessage, botMessage]);
      setSelectedCon(uCon.length + 1);

      //console.log(selectedCon);

      setNewPrompt("");
      console.log(uCon);
      console.log(uMessages);
    } else {
      const ids = uMessages.length + 1;
      const nMessage: Message = {
        id: ids,
        conversion_id: selectedCon,
        sender: "user",
        text: newPrompt,
      };

      const botMessage: Message = {
        id: ids + 1,
        conversion_id: selectedCon,
        sender: "bot",
        text: "Probleme au niveau du server",
      };

      setUMessages([...uMessages, nMessage, botMessage]);
      console.log(uMessages);

      //console.log(selectedCon);

      setNewPrompt("");
    }
  };

  return (
    <div className="gpt-root">
      <aside className="gpt-sidebar">
        <button
          className="theme-toggle-btn sidebar-theme-btn"
          style={{ marginBottom: 16, width: "100%" }}
          aria-label="Changer le mode sombre/clair"
          onClick={() => {
            const theme =
              document.body.getAttribute("data-theme") === "dark"
                ? "light"
                : "dark";
            document.body.setAttribute("data-theme", theme);
            localStorage.setItem("theme", theme);
          }}
        >
          {document.body.getAttribute("data-theme") === "dark"
            ? "☀️ Mode clair"
            : "🌙 Mode sombre"}
        </button>
        <div className="gpt-sidebar-logo-row">
          <div className="gpt-logo">
            <GptLogo />
          </div>
          <span className="gpt-sidebar-title">ChatGPT</span>
        </div>
        <button
          className="gpt-sidebar-btn gpt-new-chat-btn"
          onClick={() => setSelectedCon(undefined)}
        >
          <span className="gpt-sidebar-btn-icon">
            <PlusIcon />
          </span>
          <span>Nouveau chat</span>
        </button>
        <div className="gpt-sidebar-menu">
          <button className="gpt-sidebar-btn">
            <span className="gpt-sidebar-btn-icon">
              <SearchIcon />
            </span>{" "}
            <span>Rechercher</span>
          </button>
          <button className="gpt-sidebar-btn">
            <span className="gpt-sidebar-btn-icon">
              <LibraryIcon />
            </span>{" "}
            <span>Bibliothèque</span>
          </button>
        </div>
        <div className="gpt-conversation-list">
          {uCon.map((conversa) => (
            <div
              key={conversa.id}
              className={`gpt-conversation-item${
                selectedCon === conversa.id ? " selected" : ""
              }`}
              onClick={() => setSelectedCon(conversa.id)}
            >
              <span className="gpt-conversation-title">{conversa.title}</span>
            </div>
          ))}
        </div>
      </aside>
      <main className="gpt-chat-area">
        <div className="gpt-chat-messages">
          {selectedCon === 0 || selectedCon ? (
            <React.Fragment>
              <div className="gpt-chat-title">{title}</div>
              {message.map((mes) => (
                <div
                  key={mes.id}
                  className={`gpt-message-bubble ${
                    mes.sender === "bot" ? "bot" : "user"
                  }`}
                >
                  <span className="gpt-message-sender">
                    {mes.sender === "bot" ? "ChatGPT" : "Vous"}
                  </span>
                  <span className="gpt-message-text">{mes.text}</span>
                </div>
              ))}
            </React.Fragment>
          ) : (
            <div className="gpt-chat-title">
              Un nouveau monde s'ouvre à vous
            </div>
          )}
        </div>
        <form
          className="gpt-chat-input-bar"
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
        >
          <textarea
            className="gpt-chat-input"
            placeholder="Envoyer un message..."
            value={newPrompt}
            onChange={handlePromptChange}
            rows={1}
            required
          />
          <button className="gpt-send-btn" type="submit">
            Envoyer
          </button>
        </form>
      </main>
    </div>
  );
};

export default App;

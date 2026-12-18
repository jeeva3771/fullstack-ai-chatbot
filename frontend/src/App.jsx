
import { useState, useEffect, useRef } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import "./App.css";
import KnowledgeUpload from "./components/KnowledgeUpload";

const API_URL = "http://localhost:5000/api/chat";

function App() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [error, setError] = useState("");

  const [conversations, setConversations] = useState([]);
  const [conversationId, setConversationId] = useState(null);

  const bottomRef = useRef(null);

  const fetchConversations = async () => {
    try {
      const response = await axios.get(
        `${API_URL}/conversations`
      );

      setConversations(response.data);
    } catch (error) {
      console.error(error);
      setError("Unable to load chat history.");
    }
  };

  useEffect(() => {
    fetchConversations();
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [messages, loading]);

  const openConversation = async (id) => {
    if (loading || historyLoading) return;

    setHistoryLoading(true);
    setError("");

    try {
      const response = await axios.get(
        `${API_URL}/conversations/${id}`
      );

      setConversationId(response.data._id);
      setMessages(response.data.messages);
      setMessage("");

    } catch (error) {
      console.error(error);
      setError("Unable to open conversation.");
    } finally {
      setHistoryLoading(false);
    }
  };

  const newChat = () => {
    if (loading || historyLoading) return;

    setConversationId(null);
    setMessages([]);
    setMessage("");
    setError("");
  };

  const sendMessage = async (e) => {
    e.preventDefault();

    if (!message.trim() || loading || historyLoading) {
      return;
    }

    const userMessage = message.trim();

    const previousMessages = messages;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: userMessage
      }
    ]);

    setMessage("");
    setError("");
    setLoading(true);

    try {
      const response = await axios.post(API_URL, {
        message: userMessage,
        conversationId: conversationId
      });

      setConversationId(
        response.data.conversationId
      );

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: response.data.reply
        }
      ]);

      await fetchConversations();

    } catch (error) {
      console.error(error);

      setMessages(previousMessages);
      setMessage(userMessage);

      setError(
        error.response?.data?.message ||
        "Something went wrong. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-layout">

      <aside className="sidebar">

        <button
          className="new-chat-btn"
          onClick={newChat}
          disabled={loading || historyLoading}
        >
          + New Chat
        </button>

        <h4>Chat History</h4>

        <div className="history-list">
          {conversations.map((chat) => (
            <button
              key={chat._id}
              className={`history-item ${conversationId === chat._id
                ? "active"
                : ""
                }`}
              onClick={() =>
                openConversation(chat._id)
              }
              disabled={loading || historyLoading}
              title={chat.title}
            >
              {chat.title}
            </button>
          ))}
        </div>
        <KnowledgeUpload />
      </aside>

      <div className="chat-container">

        <header className="chat-header">
          <h2>AI Assistant</h2>
          <p>Powered by Gemini AI</p>
        </header>

        <div className="chat-messages">

          {historyLoading && (
            <p>Loading conversation...</p>
          )}

          {!historyLoading && messages.length === 0 && (
            <div className="welcome">
              <h2>Welcome to AI Career Assistant!</h2>
              <p>How can I help you today?</p>
            </div>
          )}

          {messages.map((msg, index) => (
            <div
              key={index}
              className={`message ${msg.role}`}
            >
              <strong>
                {msg.role === "user"
                  ? "You"
                  : "AI Assistant"}
              </strong>

              {msg.role === "assistant" ? (
                <ReactMarkdown>
                  {msg.content}
                </ReactMarkdown>
              ) : (
                <p>{msg.content}</p>
              )}
            </div>
          ))}

          {loading && (
            <div className="message assistant">
              AI is thinking...
            </div>
          )}

          <div ref={bottomRef} />

        </div>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <form
          className="chat-input"
          onSubmit={sendMessage}
        >
          <input
            type="text"
            placeholder="Ask me anything..."
            value={message}
            onChange={(e) =>
              setMessage(e.target.value)
            }
            disabled={loading || historyLoading}
          />

          <button
            type="submit"
            disabled={
              loading ||
              historyLoading ||
              !message.trim()
            }
          >
            {loading ? "Wait..." : "Send"}
          </button>
        </form>

      </div>
    </div>
  );
}

export default App;

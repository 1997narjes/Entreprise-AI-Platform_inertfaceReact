import { useState } from "react";
import axios from "axios";

const API_URL = "http://127.0.0.1:8000";

function App() {
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!query.trim()) return;

    const userMsg = { role: "user", text: query };
    setMessages(prev => [...prev, userMsg]);
    setQuery("");
    setLoading(true);

    try {
      const response = await axios.post(`${API_URL}/chat`, {
        query: query
      });

      const agentMsg = {
        role: "agent",
        text: response.data.response
      };
      setMessages(prev => [...prev, agentMsg]);
    } catch (error) {
      setMessages(prev => [...prev, {
        role: "agent",
        text: "Error: " + error.message
      }]);
    }
    setLoading(false);
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <h1 style={styles.title}>🤖 Enterprise AI Platform</h1>
        <p style={styles.subtitle}>
          LangGraph • LangChain • RAG • FastAPI
        </p>
      </div>

      {/* Chat messages */}
      <div style={styles.chatBox}>
        {messages.length === 0 && (
          <div style={styles.welcome}>
            <p>👋 Welcome! Ask me anything about our platform.</p>
            <p>Examples:</p>
            <p>• What are your pricing plans?</p>
            <p>• Analyze requirements for a bank chatbot</p>
            <p>• Calculate ROI for Professional plan x 12</p>
          </div>
        )}
        {messages.map((msg, i) => (
          <div key={i} style={
            msg.role === "user" ? styles.userMsg : styles.agentMsg
          }>
            <span style={styles.msgIcon}>
              {msg.role === "user" ? "👤" : "🤖"}
            </span>
            <p style={styles.msgText}>{msg.text}</p>
          </div>
        ))}
        {loading && (
          <div style={styles.agentMsg}>
            <span>🤖</span>
            <p style={styles.msgText}>⏳ Thinking...</p>
          </div>
        )}
      </div>

      {/* Input */}
      <div style={styles.inputBox}>
        <input
          style={styles.input}
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyPress={e => e.key === "Enter" && sendMessage()}
          placeholder="Ask the Enterprise AI Agent..."
          disabled={loading}
        />
        <button
          style={styles.button}
          onClick={sendMessage}
          disabled={loading}
        >
          {loading ? "⏳" : "Send 🚀"}
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "800px",
    margin: "0 auto",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#0d1117",
    minHeight: "100vh",
    color: "white"
  },
  header: {
    textAlign: "center",
    padding: "20px",
    borderBottom: "1px solid #30363d",
    marginBottom: "20px"
  },
  title: {
    fontSize: "28px",
    color: "#58a6ff",
    margin: "0"
  },
  subtitle: {
    color: "#8b949e",
    fontSize: "14px"
  },
  chatBox: {
    minHeight: "400px",
    maxHeight: "500px",
    overflowY: "auto",
    padding: "10px",
    marginBottom: "20px"
  },
  welcome: {
    color: "#8b949e",
    textAlign: "center",
    marginTop: "50px",
    lineHeight: "2"
  },
  userMsg: {
    display: "flex",
    gap: "10px",
    marginBottom: "15px",
    justifyContent: "flex-end"
  },
  agentMsg: {
    display: "flex",
    gap: "10px",
    marginBottom: "15px"
  },
  msgIcon: {
    fontSize: "20px"
  },
  msgText: {
    backgroundColor: "#161b22",
    padding: "12px 16px",
    borderRadius: "10px",
    margin: "0",
    maxWidth: "80%",
    lineHeight: "1.6",
    border: "1px solid #30363d"
  },
  inputBox: {
    display: "flex",
    gap: "10px"
  },
  input: {
    flex: 1,
    padding: "12px 16px",
    borderRadius: "8px",
    border: "1px solid #30363d",
    backgroundColor: "#161b22",
    color: "white",
    fontSize: "14px"
  },
  button: {
    padding: "12px 24px",
    backgroundColor: "#238636",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "bold"
  }
};

export default App;
import React, { useState, useEffect, useRef } from "react";
import { Send, MessageSquare, User } from "lucide-react";
import { socket } from "../../socket/socket";
import { useAuth } from "../../contexts/AuthContext";

const Chat = () => {
  const [mentors, setMentors] = useState([]);
  const [selectedMentor, setSelectedMentor] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [loadingMentors, setLoadingMentors] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);

  const { user } = useAuth();
  const chatEndRef = useRef(null);

  // 🔥 AUTO SCROLL TO LATEST MESSAGE
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // 🔹 Fetch accepted mentors (ONLY accepted = chat enabled)
  useEffect(() => {
    const fetchMentors = async () => {
      try {
        setLoadingMentors(true);
        const token = localStorage.getItem("token");

        const res = await fetch(
          "http://localhost:5000/api/connections/student",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await res.json();

        const mapped = (data || []).map((m) => ({
          id: m._id || m.id,
          name:
            `${m.firstName || ""} ${m.lastName || ""}`.trim() ||
            m.name ||
            "Mentor",
          domain: m.domain || "General",
        }));

        setMentors(mapped);

        // Auto select first mentor after acceptance
        if (mapped.length > 0) {
          setSelectedMentor(mapped[0]);
        }

        setLoadingMentors(false);
      } catch (error) {
        console.error("Error fetching mentors:", error);
        setLoadingMentors(false);
      }
    };

    if (user?._id) fetchMentors();
  }, [user]);

  // 🔹 Fetch chat history when mentor selected
  useEffect(() => {
    const fetchMessages = async () => {
      if (!selectedMentor?.id) return;

      try {
        setLoadingMessages(true);
        const token = localStorage.getItem("token");

        const res = await fetch(
          `http://localhost:5000/api/chat/messages/${selectedMentor.id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await res.json();
        setMessages(data || []);
        setLoadingMessages(false);
      } catch (error) {
        console.error("Error fetching messages:", error);
        setLoadingMessages(false);
      }
    };

    fetchMessages();
  }, [selectedMentor]);

  // 🔹 SOCKET CONNECTION (REAL-TIME CHAT)
  useEffect(() => {
    if (!user?._id) return;

    socket.connect();
    socket.emit("register", user._id);

    socket.on("receiveMessage", (msg) => {
      // Only append if message belongs to current chat
      if (
        msg.senderId === selectedMentor?.id ||
        msg.receiverId === selectedMentor?.id
      ) {
        setMessages((prev) => [...prev, msg]);
      }
    });

    return () => {
      socket.off("receiveMessage");
      socket.disconnect();
    };
  }, [user, selectedMentor]);

  // 🔥 SEND MESSAGE (OPTIMISTIC UI + SOCKET)
  const handleSend = () => {
    if (!newMessage.trim() || !selectedMentor || !user) return;

    const messageData = {
      senderId: user._id,
      receiverId: selectedMentor.id,
      text: newMessage,
      createdAt: new Date().toISOString(),
    };

    // Optimistic UI update (instant message show)
    setMessages((prev) => [...prev, messageData]);

    socket.emit("sendMessage", messageData);
    setNewMessage("");
  };

  return (
    <div className="container bg-[#E3E6E9] rounded-4 p-4 my-4">
      <h2 className="fw-bold text-[#04353D] mb-4 d-flex align-items-center">
        <MessageSquare className="me-2" size={28} color="#5AC5C8" />
        Chat with Mentors
      </h2>

      <div className="row">
        {/* 🔹 Mentor Sidebar */}
        <div className="col-md-4 border-end">
          <h6 className="fw-semibold text-[#04353D] mb-3">
            Accepted Mentors
          </h6>

          <ul className="list-group shadow-sm">
            {loadingMentors ? (
              <li className="list-group-item text-center">
                Loading mentors...
              </li>
            ) : mentors.length === 0 ? (
              <li className="list-group-item text-center text-muted">
                No accepted mentors yet
                <br />
                (Send request & wait for acceptance)
              </li>
            ) : (
              mentors.map((mentor) => (
                <li
                  key={mentor.id}
                  className={`list-group-item list-group-item-action ${
                    selectedMentor?.id === mentor.id ? "active" : ""
                  }`}
                  onClick={() => setSelectedMentor(mentor)}
                  style={{ cursor: "pointer" }}
                >
                  <div className="d-flex align-items-center">
                    <div
                      className="bg-[#5AC5C8] text-[#04353D] rounded-circle d-flex align-items-center justify-content-center me-3"
                      style={{ width: "40px", height: "40px" }}
                    >
                      <User size={20} />
                    </div>
                    <div>
                      <h6 className="mb-0">{mentor.name}</h6>
                      <small className="opacity-75">
                        {mentor.domain}
                      </small>
                    </div>
                  </div>
                </li>
              ))
            )}
          </ul>
        </div>

        {/* 🔹 Chat Window */}
        <div className="col-md-8 d-flex flex-column">
          {/* Header */}
          <div className="border-bottom pb-2 mb-3">
            <h5 className="fw-bold mb-0 text-[#04353D]">
              {selectedMentor?.name || "Select a Mentor"}
            </h5>
            <small className="text-muted">
              {selectedMentor?.domain || "No mentor selected"}
            </small>
          </div>

          {/* Messages */}
          <div
            className="flex-grow-1 overflow-auto p-3 rounded"
            style={{ maxHeight: "55vh", backgroundColor: "#F0F3F5" }}
          >
            {loadingMessages ? (
              <p className="text-center text-muted">
                Loading messages...
              </p>
            ) : messages.length === 0 ? (
              <p className="text-center text-muted">
                Mentor accepted your request 🎉
                <br />
                Start your conversation!
              </p>
            ) : (
              messages.map((msg, idx) => {
                const isMe = msg.senderId === user._id;

                return (
                  <div
                    key={idx}
                    className={`d-flex mb-2 ${
                      isMe ? "justify-content-end" : "justify-content-start"
                    }`}
                  >
                    <div
                      className={`p-2 rounded-3 ${
                        isMe
                          ? "bg-[#5AC5C8] text-[#04353D]"
                          : "bg-white border"
                      }`}
                      style={{
                        maxWidth: "75%",
                        wordBreak: "break-word",
                      }}
                    >
                      {msg.text}
                    </div>
                  </div>
                );
              })
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input */}
          <div className="d-flex mt-3">
            <input
              type="text"
              className="form-control"
              placeholder={
                selectedMentor
                  ? "Type your message..."
                  : "Select a mentor to start chatting"
              }
              value={newMessage}
              disabled={!selectedMentor}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyDown={(e) =>
                e.key === "Enter" && handleSend()
              }
              style={{
                borderRadius: "50px 0 0 50px",
                border: "1px solid #5AC5C8",
              }}
            />
            <button
              className="btn"
              onClick={handleSend}
              disabled={!selectedMentor}
              style={{
                backgroundColor: "#5AC5C8",
                color: "#04353D",
                borderRadius: "0 50px 50px 0",
                padding: "0.75rem 1.5rem",
              }}
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
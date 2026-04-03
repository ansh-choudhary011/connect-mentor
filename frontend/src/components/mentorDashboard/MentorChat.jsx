import React, { useState, useEffect } from "react";
import { Send, MessageSquare, User } from "lucide-react";

const MentorChat = () => {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [loadingStudents, setLoadingStudents] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);

  // 🔹 Fetch accepted students (ONLY accepted connections)
  useEffect(() => {
    fetchStudents();

    // Auto refresh every 5 sec (until socket added)
    const interval = setInterval(fetchStudents, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchStudents = async () => {
    try {
      setLoadingStudents(true);
      const token = localStorage.getItem("token");

      const res = await fetch(
        "http://localhost:5000/api/connections/mentor-connections",
        {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        }
      );

      if (!res.ok) {
        setStudents([]);
        return;
      }

      const data = await res.json();

      const mapped = data.map((s) => ({
        id: s._id || s.id,
        name: s.name || `${s.firstName || ""} ${s.lastName || ""}` || "Student",
        domain: s.domain || "General",
      }));

      setStudents(mapped);

      // Preserve selected student
      if (!selectedStudent && mapped.length > 0) {
        setSelectedStudent(mapped[0]);
      }
    } catch (err) {
      console.error("Error fetching students:", err);
      setStudents([]);
    } finally {
      setLoadingStudents(false);
    }
  };

  // 🔹 Fetch messages with selected student
  useEffect(() => {
    if (!selectedStudent?.id) return;

    const fetchMessages = async () => {
      try {
        setLoadingMessages(true);
        const token = localStorage.getItem("token");

        const res = await fetch(
          `http://localhost:5000/api/chat/messages/${selectedStudent.id}`,
          {
            headers: token ? { Authorization: `Bearer ${token}` } : {},
          }
        );

        if (!res.ok) {
          setMessages([]);
          return;
        }

        const data = await res.json();
        setMessages(data || []);
      } catch (err) {
        console.error("Error fetching messages:", err);
        setMessages([]);
      } finally {
        setLoadingMessages(false);
      }
    };

    fetchMessages();
  }, [selectedStudent]);

  // 🔹 Send message (REAL DB)
  const handleSend = async () => {
    if (!newMessage.trim() || !selectedStudent) return;

    const messageText = newMessage;

    // Optimistic UI
    const tempMsg = {
      sender: "mentor",
      text: messageText,
    };

    setMessages((prev) => [...prev, tempMsg]);
    setNewMessage("");

    try {
      const token = localStorage.getItem("token");

      await fetch("http://localhost:5000/api/chat/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token ? `Bearer ${token}` : "",
        },
        body: JSON.stringify({
          receiverId: selectedStudent.id,
          text: messageText,
        }),
      });
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  return (
    <div className="container bg-[#E3E6E9] rounded-4 p-4 my-4">
      <h2 className="fw-bold text-[#04353D] mb-4 d-flex align-items-center">
        <MessageSquare className="me-2" size={28} color="#5AC5C8" />
        Chat with Students
      </h2>

      <div className="row">
        {/* Sidebar */}
        <div className="col-md-4 border-end">
          <h6 className="fw-semibold text-[#04353D] mb-3">
            Your Students
          </h6>

          <ul className="list-group shadow-sm">
            {loadingStudents ? (
              <li className="list-group-item text-center">
                Loading students...
              </li>
            ) : students.length === 0 ? (
              <li className="list-group-item text-center">
                No accepted students yet
              </li>
            ) : (
              students.map((student) => (
                <li
                  key={student.id}
                  className={`list-group-item list-group-item-action ${
                    selectedStudent?.id === student.id ? "active" : ""
                  }`}
                  style={{ cursor: "pointer" }}
                  onClick={() => setSelectedStudent(student)}
                >
                  <div className="d-flex align-items-center">
                    <div
                      className="bg-[#5AC5C8] text-[#04353D] rounded-circle d-flex align-items-center justify-content-center me-3"
                      style={{ width: "40px", height: "40px" }}
                    >
                      <User size={20} />
                    </div>
                    <div>
                      <h6 className="mb-0 text-[#04353D]">
                        {student.name}
                      </h6>
                      <small className="text-muted">
                        {student.domain}
                      </small>
                    </div>
                  </div>
                </li>
              ))
            )}
          </ul>
        </div>

        {/* Chat Window */}
        <div className="col-md-8 d-flex flex-column">
          <div className="border-bottom pb-2 mb-3">
            <h5 className="fw-bold mb-0 text-[#04353D]">
              {selectedStudent?.name || "Select a Student"}
            </h5>
          </div>

          <div
            className="flex-grow-1 overflow-auto p-3 rounded"
            style={{ maxHeight: "55vh", backgroundColor: "#F0F3F5" }}
          >
            {loadingMessages ? (
              <p className="text-center text-muted">Loading messages...</p>
            ) : messages.length === 0 ? (
              <p className="text-center text-muted">
                No messages yet. Start the conversation!
              </p>
            ) : (
              messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`d-flex mb-2 ${
                    msg.senderRole === "mentor"
                      ? "justify-content-end"
                      : ""
                  }`}
                >
                  <div
                    className={`p-2 rounded-3 ${
                      msg.senderRole === "mentor"
                        ? "bg-[#5AC5C8] text-[#04353D]"
                        : "bg-white border"
                    }`}
                    style={{ maxWidth: "75%" }}
                  >
                    {msg.text}
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="d-flex mt-3">
            <input
              type="text"
              className="form-control"
              placeholder={
                selectedStudent
                  ? "Type your message..."
                  : "Select a student to start chatting"
              }
              value={newMessage}
              disabled={!selectedStudent}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <button
              className="btn"
              onClick={handleSend}
              disabled={!selectedStudent}
              style={{ backgroundColor: "#5AC5C8", color: "#04353D" }}
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MentorChat;
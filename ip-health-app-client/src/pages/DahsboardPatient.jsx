import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import api from "../api/axios";
import BookingForm from "../components/BookingForm";

export default function DashboardPatient() {
  const { user } = useSelector((state) => state.auth);
  const [bookings, setBookings] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [chatInput, setChatInput] = useState("");
  const [chatHistory, setChatHistory] = useState([]);

  useEffect(() => {
    api.get("/bookings/mine")
      .then(res => setBookings(res.data))
      .catch(err => console.error(err));
  }, []);

  useEffect(() => {
    api.get("/notifications")
      .then(res => setNotifications(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleBookingCreated = (newBooking) => {
    setBookings([...bookings, newBooking]);
  };

  const handleChat = async (e) => {
    e.preventDefault();
    if (!chatInput) return;
    setChatHistory([...chatHistory, { role: "user", content: chatInput }]);
    try {
      const { data } = await api.post("/chatbot", { message: chatInput });
      setChatHistory(prev => [...prev, { role: "bot", content: data.reply }]);
    } catch (err) {
      console.error(err);
    }
    setChatInput("");
  };

  return (
    <div>
      <h2>Welcome, {user?.role === "patient" ? "Patient" : ""}</h2>

      {/* Booking Form */}
      <BookingForm onBookingCreated={handleBookingCreated} />

      {/* Booking List */}
      <section className="mb-4">
        <h4>My Bookings</h4>
        {bookings.length === 0 ? (
          <p>No bookings yet.</p>
        ) : (
          <ul className="list-group">
            {bookings.map(b => (
              <li key={b.id} className="list-group-item">
                Doctor: {b.Doctor?.name} | Date: {new Date(b.date).toLocaleDateString()} | Status: {b.status}
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Notifications */}
      <section className="mb-4">
        <h4>Notifications</h4>
        {notifications.length === 0 ? (
          <p>No notifications.</p>
        ) : (
          <ul className="list-group">
            {notifications.map(n => (
              <li key={n.id} className={`list-group-item ${n.isRead ? "" : "list-group-item-info"}`}>
                {n.message}
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Chatbot */}
      <section>
        <h4>Chatbot</h4>
        <div className="border p-3 mb-2" style={{ height: "200px", overflowY: "auto" }}>
          {chatHistory.map((msg, idx) => (
            <div key={idx} className={msg.role === "user" ? "text-end" : "text-start"}>
              <span className={`badge ${msg.role === "user" ? "bg-primary" : "bg-secondary"}`}>
                {msg.content}
              </span>
            </div>
          ))}
        </div>
        <form onSubmit={handleChat} className="d-flex">
          <input
            type="text"
            className="form-control me-2"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            placeholder="Tulis pertanyaan..."
          />
          <button className="btn btn-success">Send</button>
        </form>
      </section>
    </div>
  );
}
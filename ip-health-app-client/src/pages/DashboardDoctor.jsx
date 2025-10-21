import { useEffect, useState } from "react";
import api from "../api/axios";

export default function DashboardDoctor() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    api.get("/bookings/doctor")
      .then(res => setBookings(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleApprove = async (id) => {
    try {
      await api.patch(`/bookings/${id}/approve`);
      setBookings(bookings.map(b => b.id === id ? { ...b, status: "approved" } : b));
    } catch (err) {
      console.error(err);
    }
  };

  const handleDecline = async (id) => {
    try {
      await api.patch(`/bookings/${id}/decline`);
      setBookings(bookings.map(b => b.id === id ? { ...b, status: "declined" } : b));
    } catch (err) {
      console.error(err);
    }
  };

  const handleDone = async (id) => {
    try {
      await api.patch(`/bookings/${id}/done`);
      setBookings(bookings.map(b => b.id === id ? { ...b, status: "done" } : b));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2>Doctor Dashboard</h2>
      <h4>My Bookings</h4>
      {bookings.length === 0 ? (
        <p>No bookings yet.</p>
      ) : (
        <ul className="list-group">
          {bookings.map(b => (
            <li key={b.id} className="list-group-item d-flex justify-content-between align-items-center">
              <div>
                <strong>{b.Patient?.name}</strong> <br />
                Date: {new Date(b.date).toLocaleDateString()} <br />
                Status: <span className="badge bg-info">{b.status}</span>
              </div>
              <div>
                {b.status === "pending" && (
                  <>
                    <button className="btn btn-success btn-sm me-2" onClick={() => handleApprove(b.id)}>Approve</button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDecline(b.id)}>Decline</button>
                  </>
                )}
                {b.status === "approved" && (
                  <button className="btn btn-secondary btn-sm" onClick={() => handleDone(b.id)}>Mark Done</button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
import { useEffect, useState } from "react";
import api from "../api/axios";

export default function DashboardAdmin() {
  const [users, setUsers] = useState([]);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    api.get("/admin/users")
      .then(res => setUsers(res.data))
      .catch(err => console.error(err));

    api.get("/admin/bookings")
      .then(res => setBookings(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleDeleteUser = async (id) => {
    try {
      await api.delete(`/admin/users/${id}`);
      setUsers(users.filter(u => u.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteBooking = async (id) => {
    try {
      await api.delete(`/admin/bookings/${id}`);
      setBookings(bookings.filter(b => b.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2>Admin Dashboard</h2>

      {/* User Management */}
      <section className="mb-4">
        <h4>Manage Users</h4>
        {users.length === 0 ? (
          <p>No users found.</p>
        ) : (
          <table className="table table-striped">
            <thead>
              <tr>
                <th>Name</th><th>Email</th><th>Role</th><th>Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td><span className="badge bg-info">{u.role}</span></td>
                  <td>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDeleteUser(u.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      {/* Booking Management */}
      <section>
        <h4>Manage Bookings</h4>
        {bookings.length === 0 ? (
          <p>No bookings found.</p>
        ) : (
          <table className="table table-bordered">
            <thead>
              <tr>
                <th>Patient</th><th>Doctor</th><th>Date</th><th>Status</th><th>Action</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map(b => (
                <tr key={b.id}>
                  <td>{b.Patient?.name}</td>
                  <td>{b.Doctor?.name}</td>
                  <td>{new Date(b.date).toLocaleDateString()}</td>
                  <td><span className="badge bg-secondary">{b.status}</span></td>
                  <td>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDeleteBooking(b.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}
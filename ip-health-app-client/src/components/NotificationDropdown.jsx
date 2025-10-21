import { useEffect, useState } from "react";
import api from "../api/axios";

export default function NotificationDropdown() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    api.get("/notifications")
      .then(res => setNotifications(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="dropdown">
      <button className="btn btn-light dropdown-toggle" type="button" data-bs-toggle="dropdown">
        Notifications ({notifications.filter(n => !n.isRead).length})
      </button>
      <ul className="dropdown-menu dropdown-menu-end">
        {notifications.length === 0 ? (
          <li className="dropdown-item">No notifications</li>
        ) : (
          notifications.map(n => (
            <li key={n.id} className={`dropdown-item ${n.isRead ? "" : "fw-bold"}`}>
              {n.message}
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { FaBell } from "react-icons/fa";

const statusColors = {
  Accepted: "#2ecc71",
  Rejected: "#e74c3c",
  Cancelled: "#95a5a6",
  Rescheduled: "#f39c12",
  Pending: "#9083d5",
};

const NotificationBell = () => {
  const [notifications, setNotifications] = useState([]);
  const [open, setOpen] = useState(false);
  const [unread, setUnread] = useState(0);
  const ref = useRef(null);

  const fetchNotifications = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:5000/api/v1/appointment/notifications",
        { withCredentials: true }
      );
      if (data.success && data.notifications.length > 0) {
        setNotifications((prev) => [...data.notifications, ...prev].slice(0, 20));
        setUnread((prev) => prev + data.notifications.length);
      }
    } catch {
      // Not authenticated — silently ignore
    }
  };

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 30000); // poll every 30s
    return () => clearInterval(interval);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleOpen = () => {
    setOpen((o) => !o);
    setUnread(0);
  };

  return (
    <div ref={ref} style={{ position: "relative", display: "inline-flex", alignItems: "center" }}>
      <style>{`
        .notif-btn {
          background: none;
          border: none;
          cursor: pointer;
          color: #fff;
          font-size: 20px;
          position: relative;
          padding: 4px 8px;
          display: flex;
          align-items: center;
        }
        .notif-badge {
          position: absolute;
          top: -2px;
          right: 0px;
          background: #e74c3c;
          color: #fff;
          border-radius: 50%;
          width: 16px;
          height: 16px;
          font-size: 10px;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: pulse-badge 1.5s infinite;
        }
        @keyframes pulse-badge {
          0% { transform: scale(1); }
          50% { transform: scale(1.2); }
          100% { transform: scale(1); }
        }
        .notif-dropdown {
          position: absolute;
          top: 38px;
          right: 0;
          width: 320px;
          background: #fff;
          border-radius: 14px;
          box-shadow: 0 8px 30px rgba(0,0,0,0.15);
          z-index: 9999;
          overflow: hidden;
          animation: slideDown 0.2s ease;
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .notif-header {
          padding: 14px 18px;
          font-weight: 700;
          font-size: 14px;
          color: #333;
          border-bottom: 1px solid #f0f0f0;
          background: #f8f9fa;
        }
        .notif-item {
          padding: 12px 18px;
          border-bottom: 1px solid #f5f5f5;
          cursor: default;
        }
        .notif-status {
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .notif-dept {
          font-size: 13px;
          color: #555;
          margin-top: 2px;
        }
        .notif-date {
          font-size: 11px;
          color: #aaa;
          margin-top: 2px;
        }
        .notif-note {
          font-size: 12px;
          color: #7f70cd;
          margin-top: 4px;
          font-style: italic;
        }
        .notif-empty {
          padding: 24px;
          text-align: center;
          color: #aaa;
          font-size: 13px;
        }
      `}</style>

      <button className="notif-btn" onClick={handleOpen} aria-label="Notifications">
        <FaBell />
        {unread > 0 && <span className="notif-badge">{unread > 9 ? "9+" : unread}</span>}
      </button>

      {open && (
        <div className="notif-dropdown">
          <div className="notif-header">🔔 Appointment Updates</div>
          {notifications.length === 0 ? (
            <div className="notif-empty">No new notifications</div>
          ) : (
            notifications.map((n, i) => (
              <div key={i} className="notif-item">
                <div className="notif-status" style={{ color: statusColors[n.status] || "#333" }}>
                  {n.status}
                </div>
                <div className="notif-dept">
                  {n.department} — Dr. {n.doctor?.firstName} {n.doctor?.lastName}
                </div>
                <div className="notif-date">
                  {n.appointment_date ? n.appointment_date.substring(0, 10) : ""}
                </div>
                {n.doctorNote && (
                  <div className="notif-note">📝 {n.doctorNote}</div>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default NotificationBell;

import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { FaCalendarAlt, FaTimesCircle, FaClock, FaCheckCircle, FaUserMd, FaChevronRight } from "react-icons/fa";

const statusColors = {
  Accepted: "#2ecc71",
  Rejected: "#e74c3c",
  Cancelled: "#95a5a6",
  Rescheduled: "#f39c12",
  Pending: "#9083d5",
};

const MyAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Reschedule state
  const [rescheduleId, setRescheduleId] = useState(null);
  const [newDate, setNewDate] = useState("");

  // Cancel state
  const [cancelId, setCancelId] = useState(null);
  const [cancelReason, setCancelReason] = useState("");

  const fetchMyAppointments = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:5000/api/v1/appointment/mine",
        { withCredentials: true }
      );
      if (data.success) {
        setAppointments(data.appointments);
      }
    } catch (error) {
      console.error("Error fetching patient appointments:", error);
      toast.error("Failed to load appointments");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyAppointments();
  }, []);

  const handleReschedule = async (e, id) => {
    e.preventDefault();
    if (!newDate) {
      toast.error("Please pick a new date.");
      return;
    }
    try {
      const { data } = await axios.put(
        `http://localhost:5000/api/v1/appointment/reschedule/${id}`,
        { newDate },
        { withCredentials: true }
      );
      if (data.success) {
        toast.success(data.message);
        setRescheduleId(null);
        setNewDate("");
        fetchMyAppointments();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Reschedule failed");
    }
  };

  const handleCancel = async (e, id) => {
    e.preventDefault();
    try {
      const { data } = await axios.put(
        `http://localhost:5000/api/v1/appointment/cancel/${id}`,
        { reason: cancelReason },
        { withCredentials: true }
      );
      if (data.success) {
        toast.success(data.message);
        setCancelId(null);
        setCancelReason("");
        fetchMyAppointments();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Cancel failed");
    }
  };

  if (loading) {
    return (
      <div className="appt-loading">
        <div className="loader"></div>
      </div>
    );
  }

  return (
    <>
      <style>{`
        .my-appointments-page {
          padding: 120px 4% 80px 4%;
          background: #f8f9fc;
          min-height: 90vh;
        }
        .page-header {
          max-width: 800px;
          margin: 0 auto 40px auto;
          text-align: center;
        }
        .page-header h1 {
          font-size: 32px;
          font-weight: 800;
          color: #333;
          margin-bottom: 8px;
        }
        .page-header p {
          color: #666;
        }
        .appointments-container {
          max-width: 800px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .appointment-card {
          background: #fff;
          border-radius: 18px;
          padding: 24px;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.03);
          border: 1px solid rgba(144, 131, 213, 0.08);
          display: flex;
          flex-direction: column;
          gap: 16px;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .appointment-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(144, 131, 213, 0.06);
        }
        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          flex-wrap: wrap;
          gap: 12px;
        }
        .doc-info {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .doc-icon {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          background: #f0eeff;
          color: #9083d5;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
        }
        .doc-title {
          font-size: 16px;
          font-weight: 800;
          color: #333;
          margin: 0;
        }
        .doc-dept {
          font-size: 13px;
          color: #9083d5;
          font-weight: 600;
        }
        .status-badge {
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          color: #fff;
        }
        .card-details {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 12px;
          border-top: 1px solid #f5f5f5;
          border-bottom: 1px solid #f5f5f5;
          padding: 16px 0;
        }
        .detail-item {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 14px;
          color: #555;
        }
        .detail-item svg {
          color: #9083d5;
        }
        .doctor-note-box {
          background: #fcfbff;
          border-left: 4px solid #9083d5;
          border-radius: 8px;
          padding: 14px 18px;
          font-size: 13.5px;
          color: #555;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .doctor-note-title {
          font-weight: 700;
          color: #7f70cd;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .card-actions {
          display: flex;
          gap: 12px;
          justify-content: flex-end;
          flex-wrap: wrap;
        }
        .btn-action {
          padding: 10px 18px;
          border-radius: 10px;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          transition: background 0.2s, transform 0.1s;
          border: none;
        }
        .btn-reschedule {
          background: #f0eeff;
          color: #9083d5;
        }
        .btn-reschedule:hover {
          background: #e4e0ff;
        }
        .btn-cancel {
          background: #fdf2f2;
          color: #e74c3c;
        }
        .btn-cancel:hover {
          background: #fde8e8;
        }
        .action-inline-form {
          background: #fafafa;
          border-radius: 12px;
          padding: 16px;
          border: 1px solid #eee;
          display: flex;
          flex-direction: column;
          gap: 12px;
          animation: slideDown 0.25s ease;
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .inline-input {
          padding: 10px 14px;
          border-radius: 8px;
          border: 1.5px solid #ddd;
          font-size: 13.5px;
          outline: none;
          background: #fff;
        }
        .inline-input:focus {
          border-color: #9083d5;
        }
        .inline-btn-group {
          display: flex;
          gap: 10px;
          justify-content: flex-end;
        }
        .empty-appointments {
          background: #fff;
          border-radius: 20px;
          padding: 60px 40px;
          text-align: center;
          border: 1.5px dashed #e0e0e0;
          box-shadow: 0 4px 15px rgba(0,0,0,0.01);
        }
        .empty-appointments h3 {
          font-size: 20px;
          color: #333;
          margin-bottom: 8px;
        }
        .empty-appointments p {
          color: #888;
          margin-bottom: 24px;
        }
        .empty-btn {
          background: linear-gradient(135deg, #9083d5, #7f70cd);
          color: #fff;
          border: none;
          padding: 12px 24px;
          border-radius: 10px;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
        }
        .appt-loading {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 80vh;
        }
      `}</style>

      <div className="my-appointments-page">
        <div className="page-header">
          <h1>My Appointments</h1>
          <p>Track your schedule, view notes, and manage your booked clinical consultations</p>
        </div>

        <div className="appointments-container">
          {appointments.length === 0 ? (
            <div className="empty-appointments">
              <h3>No Booked Appointments</h3>
              <p>You haven't scheduled any consultations with our specialists yet.</p>
              <button className="empty-btn" onClick={() => window.location.href = "/appointment"}>
                Book An Appointment
              </button>
            </div>
          ) : (
            appointments.map((appt) => {
              const showActions = appt.status !== "Cancelled" && appt.status !== "Rejected";
              
              return (
                <div key={appt._id} className="appointment-card">
                  {/* Card Header */}
                  <div className="card-header">
                    <div className="doc-info">
                      <div className="doc-icon">
                        <FaUserMd />
                      </div>
                      <div>
                        <p className="doc-title">Dr. {appt.doctor?.firstName} {appt.doctor?.lastName}</p>
                        <span className="doc-dept">{appt.department}</span>
                      </div>
                    </div>
                    <span className="status-badge" style={{ backgroundColor: statusColors[appt.status] || "#95a5a6" }}>
                      {appt.status}
                    </span>
                  </div>

                  {/* Details Section */}
                  <div className="card-details">
                    <div className="detail-item">
                      <FaCalendarAlt />
                      <span>
                        Date: {appt.appointment_date ? appt.appointment_date.substring(0, 10) : ""}
                      </span>
                    </div>
                    {appt.rescheduledDate && (
                      <div className="detail-item" style={{ color: "#f39c12" }}>
                        <FaClock />
                        <span>Originally: {appt.rescheduledDate.substring(0, 10)}</span>
                      </div>
                    )}
                  </div>

                  {/* Doctor's Response Note */}
                  {appt.doctorNote && (
                    <div className="doctor-note-box">
                      <div className="doctor-note-title">
                        <span>📝 Doctor's Note</span>
                      </div>
                      <p style={{ margin: 0 }}>{appt.doctorNote}</p>
                    </div>
                  )}

                  {/* Cancel Reason Display */}
                  {appt.status === "Cancelled" && appt.cancelReason && (
                    <p style={{ fontSize: "13px", color: "#e74c3c", fontStyle: "italic", margin: 0 }}>
                      Reason for cancellation: "{appt.cancelReason}"
                    </p>
                  )}

                  {/* Action Buttons */}
                  {showActions && rescheduleId !== appt._id && cancelId !== appt._id && (
                    <div className="card-actions">
                      <button
                        className="btn-action btn-reschedule"
                        onClick={() => {
                          setRescheduleId(appt._id);
                          setCancelId(null);
                        }}
                      >
                        Reschedule
                      </button>
                      <button
                        className="btn-action btn-cancel"
                        onClick={() => {
                          setCancelId(appt._id);
                          setRescheduleId(null);
                        }}
                      >
                        Cancel Appointment
                      </button>
                    </div>
                  )}

                  {/* Inline Reschedule Form */}
                  {rescheduleId === appt._id && (
                    <form className="action-inline-form" onSubmit={(e) => handleReschedule(e, appt._id)}>
                      <p style={{ margin: 0, fontWeight: 700, fontSize: "14px", color: "#555" }}>Reschedule Appointment</p>
                      <input
                        type="date"
                        className="inline-input"
                        value={newDate}
                        onChange={(e) => setNewDate(e.target.value)}
                        required
                      />
                      <div className="inline-btn-group">
                        <button
                          type="button"
                          className="btn-action"
                          style={{ background: "#eee", color: "#666" }}
                          onClick={() => setRescheduleId(null)}
                        >
                          Cancel
                        </button>
                        <button type="submit" className="btn-action btn-reschedule">
                          Submit Date
                        </button>
                      </div>
                    </form>
                  )}

                  {/* Inline Cancellation Form */}
                  {cancelId === appt._id && (
                    <form className="action-inline-form" onSubmit={(e) => handleCancel(e, appt._id)}>
                      <p style={{ margin: 0, fontWeight: 700, fontSize: "14px", color: "#e74c3c" }}>Provide Cancellation Reason</p>
                      <input
                        type="text"
                        className="inline-input"
                        placeholder="Reason (e.g., Change of plans, illness)"
                        value={cancelReason}
                        onChange={(e) => setCancelReason(e.target.value)}
                        required
                      />
                      <div className="inline-btn-group">
                        <button
                          type="button"
                          className="btn-action"
                          style={{ background: "#eee", color: "#666" }}
                          onClick={() => setCancelId(null)}
                        >
                          Keep Appointment
                        </button>
                        <button type="submit" className="btn-action btn-cancel">
                          Confirm Cancellation
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </>
  );
};

export default MyAppointments;

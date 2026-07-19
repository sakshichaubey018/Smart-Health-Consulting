import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { FaStar, FaRegStar, FaUserMd, FaMapMarkerAlt, FaClock, FaCalendarAlt, FaChevronLeft } from "react-icons/fa";
import { MdAttachMoney } from "react-icons/md";

const DoctorProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userRating, setUserRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [ratingSubmitting, setRatingSubmitting] = useState(false);

  const fetchDoctorProfile = async () => {
    try {
      const { data } = await axios.get(
        `http://localhost:5000/api/v1/user/doctor/${id}`,
        { withCredentials: true }
      );
      if (data.success) {
        setDoctor(data.doctor);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Error fetching profile");
      navigate("/doctors");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctorProfile();
  }, [id]);

  const handleRatingSubmit = async (e) => {
    e.preventDefault();
    if (userRating === 0) {
      toast.error("Please select a rating before submitting!");
      return;
    }
    setRatingSubmitting(true);
    try {
      const { data } = await axios.post(
        `http://localhost:5000/api/v1/user/doctor/${id}/rate`,
        { rating: userRating },
        { withCredentials: true }
      );
      if (data.success) {
        toast.success(data.message);
        // Refresh doctor details to update rating display
        fetchDoctorProfile();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Only authenticated patients can rate doctors.");
    } finally {
      setRatingSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="profile-loading">
        <div className="loader"></div>
      </div>
    );
  }

  if (!doctor) return null;

  const avatarUrl = doctor.docAvatar?.url || "/docHolder.jpg";

  return (
    <>
      <style>{`
        .doctor-profile-page {
          padding: 120px 4% 80px 4%;
          background: #f8f9fc;
          min-height: 90vh;
        }
        .back-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #9083d5;
          font-weight: 700;
          cursor: pointer;
          margin-bottom: 24px;
          transition: transform 0.2s;
        }
        .back-link:hover {
          transform: translateX(-4px);
        }
        .profile-container {
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: 40px;
          max-width: 1200px;
          margin: 0 auto;
        }
        @media (max-width: 768px) {
          .profile-container {
            grid-template-columns: 1fr;
          }
        }
        .profile-left-col {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .profile-card {
          background: #fff;
          border-radius: 20px;
          padding: 30px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04);
          text-align: center;
          border: 1px solid rgba(144, 131, 213, 0.1);
        }
        .profile-avatar {
          width: 180px;
          height: 180px;
          border-radius: 50%;
          object-fit: cover;
          margin-bottom: 20px;
          border: 6px solid #f0eeff;
        }
        .profile-name {
          font-size: 24px;
          font-weight: 800;
          color: #333;
          margin-bottom: 6px;
        }
        .profile-spec {
          color: #9083d5;
          font-weight: 700;
          font-size: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          margin-bottom: 12px;
        }
        .rating-summary {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          margin-bottom: 20px;
        }
        .rating-stars {
          display: flex;
          gap: 2px;
        }
        .rating-stars svg {
          color: #f39c12;
          font-size: 16px;
        }
        .rating-count {
          color: #888;
          font-size: 13px;
          font-weight: 600;
        }
        .profile-details-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
          text-align: left;
          border-top: 1px solid #f5f5f5;
          padding-top: 20px;
        }
        .detail-item {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 14px;
          color: #555;
        }
        .detail-item svg {
          color: #9083d5;
          font-size: 16px;
        }
        .profile-right-col {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .info-section {
          background: #fff;
          border-radius: 20px;
          padding: 30px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04);
          border: 1px solid rgba(144, 131, 213, 0.1);
        }
        .section-title {
          font-size: 18px;
          font-weight: 800;
          color: #333;
          margin-bottom: 16px;
          padding-bottom: 8px;
          border-bottom: 2px solid #f0eeff;
        }
        .bio-text {
          font-size: 15px;
          line-height: 1.6;
          color: #555;
        }
        .availability-table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 10px;
        }
        .availability-table th, .availability-table td {
          padding: 12px;
          text-align: left;
          font-size: 14px;
        }
        .availability-table th {
          background: #f8f9fc;
          color: #555;
          font-weight: 700;
          border-bottom: 2px solid #eee;
        }
        .availability-table td {
          border-bottom: 1px solid #f5f5f5;
          color: #666;
        }
        .action-container {
          display: flex;
          gap: 16px;
          margin-top: 10px;
        }
        .cta-btn {
          flex: 1;
          background: linear-gradient(135deg, #9083d5, #7f70cd);
          color: #fff;
          border: none;
          padding: 14px 28px;
          border-radius: 12px;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          transition: transform 0.2s, opacity 0.2s;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          box-shadow: 0 8px 20px rgba(144, 131, 213, 0.35);
        }
        .cta-btn:hover {
          opacity: 0.95;
          transform: translateY(-2px);
        }
        .rating-widget {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .interactive-stars {
          display: flex;
          gap: 6px;
          font-size: 24px;
        }
        .interactive-stars svg {
          cursor: pointer;
          transition: transform 0.1s;
        }
        .interactive-stars svg:hover {
          transform: scale(1.15);
        }
        .submit-rating-btn {
          background: #333;
          color: #fff;
          border: none;
          padding: 8px 16px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          transition: background 0.2s;
          width: fit-content;
        }
        .submit-rating-btn:hover {
          background: #444;
        }
        .profile-loading {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 80vh;
        }
      `}</style>

      <div className="doctor-profile-page">
        <div className="back-link" onClick={() => navigate("/doctors")}>
          <FaChevronLeft /> Back to Directory
        </div>

        <div className="profile-container">
          {/* Left Column: Avatar & Basic Stats */}
          <div className="profile-left-col">
            <div className="profile-card">
              <img className="profile-avatar" src={avatarUrl} alt={`Dr. ${doctor.firstName}`} />
              <h2 className="profile-name">Dr. {doctor.firstName} {doctor.lastName}</h2>
              <div className="profile-spec">
                <FaUserMd /> {doctor.specialization || doctor.doctorDepartment || "General Medicine"}
              </div>

              <div className="rating-summary">
                <div className="rating-stars">
                  {Array.from({ length: 5 }, (_, i) => {
                    const starVal = i + 1;
                    return doctor.rating >= starVal ? (
                      <FaStar key={i} />
                    ) : doctor.rating >= starVal - 0.5 ? (
                      <FaStar key={i} style={{ opacity: 0.5 }} /> // Simple fallback representation
                    ) : (
                      <FaRegStar key={i} />
                    );
                  })}
                </div>
                <span className="rating-count">
                  {doctor.rating ? doctor.rating.toFixed(1) : "0.0"} ({doctor.totalRatings} Reviews)
                </span>
              </div>

              <div className="profile-details-list">
                <div className="detail-item">
                  <FaClock />
                  <span>{doctor.experience || 0} Years Experience</span>
                </div>
                <div className="detail-item">
                  <MdAttachMoney />
                  <span style={{ fontWeight: 700, color: "#2ecc71" }}>
                    Consultation Fee: {doctor.fees > 0 ? `$${doctor.fees}` : "Free"}
                  </span>
                </div>
                {doctor.location && (
                  <div className="detail-item">
                    <FaMapMarkerAlt />
                    <span>{doctor.location}</span>
                  </div>
                )}
              </div>
            </div>

            {/* In-app rating form */}
            <div className="info-section">
              <div className="section-title">Rate this Doctor</div>
              <form className="rating-widget" onSubmit={handleRatingSubmit}>
                <div className="interactive-stars">
                  {Array.from({ length: 5 }, (_, i) => {
                    const starVal = i + 1;
                    const isFilled = hoverRating ? hoverRating >= starVal : userRating >= starVal;
                    return isFilled ? (
                      <FaStar
                        key={i}
                        style={{ color: "#f39c12" }}
                        onClick={() => setUserRating(starVal)}
                        onMouseEnter={() => setHoverRating(starVal)}
                        onMouseLeave={() => setHoverRating(0)}
                      />
                    ) : (
                      <FaRegStar
                        key={i}
                        style={{ color: "#bdc3c7" }}
                        onClick={() => setUserRating(starVal)}
                        onMouseEnter={() => setHoverRating(starVal)}
                        onMouseLeave={() => setHoverRating(0)}
                      />
                    );
                  })}
                </div>
                <button type="submit" className="submit-rating-btn" disabled={ratingSubmitting}>
                  {ratingSubmitting ? "Submitting..." : "Submit Rating"}
                </button>
              </form>
            </div>
          </div>

          {/* Right Column: Bio & Availability Schedule */}
          <div className="profile-right-col">
            <div className="info-section">
              <div className="section-title">About the Doctor</div>
              <p className="bio-text">
                {doctor.bio || `Dr. ${doctor.firstName} ${doctor.lastName} is an esteemed specialist in ${doctor.specialization || doctor.doctorDepartment || "General Medicine"}. With extensive expertise and a compassionate care philosophy, they are dedicated to delivering state-of-the-art medical evaluations and personalized treatment plans to patients.`}
              </p>
            </div>

            <div className="info-section">
              <div className="section-title">Weekly Availability Schedule</div>
              {doctor.availability && doctor.availability.length > 0 ? (
                <table className="availability-table">
                  <thead>
                    <tr>
                      <th>Day</th>
                      <th>Time Slot</th>
                    </tr>
                  </thead>
                  <tbody>
                    {doctor.availability.map((item, index) => (
                      <tr key={index}>
                        <td style={{ fontWeight: 700 }}>{item.day}</td>
                        <td>{item.startTime} - {item.endTime}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p style={{ color: "#888", fontSize: "14px", fontStyle: "italic" }}>
                  Please call the clinic or proceed to appointment booking to view immediate timeslots.
                </p>
              )}
            </div>

            <div className="action-container">
              <button
                className="cta-btn"
                onClick={() => navigate("/appointment", { state: { doctor } })}
              >
                <FaCalendarAlt /> Book Appointment Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DoctorProfile;

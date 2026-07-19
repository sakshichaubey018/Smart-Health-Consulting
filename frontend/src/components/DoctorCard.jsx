import React from "react";
import { useNavigate } from "react-router-dom";
import { FaStar, FaStarHalfAlt, FaRegStar, FaMapMarkerAlt, FaClock, FaUserMd } from "react-icons/fa";
import { MdAttachMoney } from "react-icons/md";

const StarRating = ({ rating }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (rating >= i) stars.push(<FaStar key={i} style={{ color: "#f39c12" }} />);
    else if (rating >= i - 0.5) stars.push(<FaStarHalfAlt key={i} style={{ color: "#f39c12" }} />);
    else stars.push(<FaRegStar key={i} style={{ color: "#f39c12" }} />);
  }
  return <span style={{ display: "inline-flex", gap: "2px", fontSize: "13px" }}>{stars}</span>;
};

const DoctorCard = ({ doctor }) => {
  const navigate = useNavigate();
  const avatarUrl = doctor.docAvatar?.url || "/docHolder.jpg";

  return (
    <>
      <style>{`
        .doctor-card {
          background: #fff;
          border-radius: 18px;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(0,0,0,0.08);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
          cursor: pointer;
          display: flex;
          flex-direction: column;
        }
        .doctor-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 30px rgba(144,131,213,0.2);
        }
        .doctor-card-img {
          width: 100%;
          height: 200px;
          object-fit: cover;
          background: #f0eeff;
        }
        .doctor-card-body {
          padding: 16px;
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .doctor-card-name {
          font-size: 17px;
          font-weight: 800;
          color: #222;
          margin: 0;
        }
        .doctor-card-spec {
          font-size: 13px;
          color: #9083d5;
          font-weight: 600;
        }
        .doctor-card-meta {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          color: #666;
        }
        .doctor-card-meta svg { color: #9083d5; flex-shrink: 0; }
        .doctor-card-footer {
          padding: 12px 16px;
          border-top: 1px solid #f5f5f5;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .book-btn {
          background: linear-gradient(135deg, #9083d5, #7f70cd);
          color: #fff;
          border: none;
          border-radius: 10px;
          padding: 8px 20px;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          transition: opacity 0.2s, transform 0.2s;
          letter-spacing: 0.5px;
        }
        .book-btn:hover { opacity: 0.9; transform: scale(1.04); }
      `}</style>

      <div className="doctor-card" onClick={() => navigate(`/doctors/${doctor._id}`)}>
        <img className="doctor-card-img" src={avatarUrl} alt={`Dr. ${doctor.firstName}`} />
        <div className="doctor-card-body">
          <p className="doctor-card-name">
            Dr. {doctor.firstName} {doctor.lastName}
          </p>
          <p className="doctor-card-spec">
            <FaUserMd style={{ marginRight: 4 }} />
            {doctor.specialization || doctor.doctorDepartment || "General"}
          </p>
          <div className="doctor-card-meta">
            <StarRating rating={doctor.rating || 0} />
            <span style={{ color: "#aaa", fontSize: "12px" }}>
              ({doctor.totalRatings || 0})
            </span>
          </div>
          {doctor.location && (
            <div className="doctor-card-meta">
              <FaMapMarkerAlt size={12} />
              <span>{doctor.location}</span>
            </div>
          )}
          {doctor.experience > 0 && (
            <div className="doctor-card-meta">
              <FaClock size={12} />
              <span>{doctor.experience} yrs experience</span>
            </div>
          )}
        </div>
        <div className="doctor-card-footer">
          <span style={{ display: "flex", alignItems: "center", gap: 4, fontWeight: 700, color: "#2ecc71", fontSize: "15px" }}>
            <MdAttachMoney size={18} />
            {doctor.fees > 0 ? `${doctor.fees}` : "Free"}
          </span>
          <button className="book-btn" onClick={(e) => { e.stopPropagation(); navigate("/appointment"); }}>
            Book Now
          </button>
        </div>
      </div>
    </>
  );
};

export default DoctorCard;

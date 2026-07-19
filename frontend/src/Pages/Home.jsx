import React from "react";
import { useNavigate } from "react-router-dom";
import Hero from "../components/Hero";
import Biography from "../components/Biography";
import MessageForm from "../components/MessageForm";
import Departments from "../components/Departments";
import { FaUserMd, FaChevronRight } from "react-icons/fa";

const Home = () => {
  const navigate = useNavigate();

  const specialties = [
    { name: "Pediatrics", emoji: "👶" },
    { name: "Orthopedics", emoji: "🦴" },
    { name: "Cardiology", emoji: "❤️" },
    { name: "Neurology", emoji: "🧠" },
    { name: "Oncology", emoji: "🎗️" },
    { name: "Radiology", emoji: "🩻" },
    { name: "Physical Therapy", emoji: "💪" },
    { name: "Dermatology", emoji: "✨" },
  ];

  return (
    <>
      <style>{`
        .home-specialties-section {
          padding: 60px 4%;
          background: #ffffff;
          text-align: center;
        }
        .section-header {
          margin-bottom: 35px;
        }
        .section-header h2 {
          font-size: 30px;
          color: #333;
          font-weight: 800;
        }
        .section-header p {
          color: #666;
          font-size: 15px;
          margin-top: 5px;
        }
        .chips-container {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 16px;
          max-width: 1000px;
          margin: 0 auto 30px auto;
        }
        .specialty-chip {
          background: #f8f9fc;
          border: 1px solid rgba(144, 131, 213, 0.12);
          border-radius: 30px;
          padding: 12px 24px;
          font-size: 14px;
          font-weight: 700;
          color: #555;
          cursor: pointer;
          transition: all 0.25s ease;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .specialty-chip:hover {
          background: #9083d5;
          color: #fff;
          border-color: #9083d5;
          transform: translateY(-3px);
          box-shadow: 0 8px 20px rgba(144, 131, 213, 0.2);
        }
        .search-cta-banner {
          background: linear-gradient(135deg, #9083d5, #7f70cd);
          border-radius: 20px;
          padding: 30px;
          max-width: 1000px;
          margin: 40px auto 0 auto;
          color: #fff;
          display: flex;
          justify-content: space-between;
          align-items: center;
          text-align: left;
          box-shadow: 0 10px 25px rgba(144,131,213,0.3);
        }
        @media (max-width: 768px) {
          .search-cta-banner {
            flex-direction: column;
            text-align: center;
            gap: 20px;
          }
        }
        .search-cta-btn {
          background: #fff;
          color: #7f70cd;
          border: none;
          padding: 14px 28px;
          border-radius: 12px;
          font-weight: 700;
          cursor: pointer;
          transition: transform 0.2s;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .search-cta-btn:hover {
          transform: scale(1.05);
        }
      `}</style>

      <Hero
        title={
          "Welcome to ZeeCare Medical Institute | Your Trusted Healthcare Provider"
        }
        imageUrl={"/hero.png"}
      />
      <Biography imageUrl={"/about.png"} />
      <Departments />

      {/* Specialties Discovery Section */}
      <section className="home-specialties-section">
        <div className="section-header">
          <h2>Browse Doctors by Specialty</h2>
          <p>Find experienced medical professionals across various clinical departments</p>
        </div>
        <div className="chips-container">
          {specialties.map((spec, idx) => (
            <div
              key={idx}
              className="specialty-chip"
              onClick={() => navigate(`/doctors?specialty=${spec.name}`)}
            >
              <span>{spec.emoji}</span>
              <span>{spec.name}</span>
            </div>
          ))}
        </div>

        <div className="search-cta-banner">
          <div>
            <h3 style={{ fontSize: "22px", fontWeight: 800, margin: 0 }}>Can't find a specialty?</h3>
            <p style={{ margin: "5px 0 0 0", opacity: 0.9, fontSize: "14px" }}>
              Explore our full directory of doctors with location, rating, and schedule filters.
            </p>
          </div>
          <button className="search-cta-btn" onClick={() => navigate("/doctors")}>
            <FaUserMd /> Search All Doctors <FaChevronRight />
          </button>
        </div>
      </section>

      <MessageForm />
    </>
  );
};

export default Home;

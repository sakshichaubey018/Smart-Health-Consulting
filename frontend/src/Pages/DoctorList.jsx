import React, { useState, useEffect } from "react";
import axios from "axios";
import { useSearchParams } from "react-router-dom";
import DoctorCard from "../components/DoctorCard";
import { FaSearch, FaFilter, FaRedo } from "react-icons/fa";

const DoctorList = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  
  // State from query parameters or default
  const [specialty, setSpecialty] = useState(searchParams.get("specialty") || "");
  const [location, setLocation] = useState(searchParams.get("location") || "");
  const [minRating, setMinRating] = useState(searchParams.get("minRating") || "0");
  const [day, setDay] = useState(searchParams.get("day") || "");
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  // Departments/Specialties matching frontend config
  const departmentsArray = [
    "Pediatrics",
    "Orthopedics",
    "Cardiology",
    "Neurology",
    "Oncology",
    "Radiology",
    "Physical Therapy",
    "Dermatology",
  ];

  const daysOfWeek = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday"
  ];

  const fetchDoctors = async () => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams();
      if (specialty) queryParams.append("specialty", specialty);
      if (location) queryParams.append("location", location);
      if (minRating && minRating !== "0") queryParams.append("minRating", minRating);
      if (day) queryParams.append("day", day);

      const { data } = await axios.get(
        `http://localhost:5000/api/v1/user/doctors/search?${queryParams.toString()}`,
        { withCredentials: true }
      );
      if (data.success) {
        setDoctors(data.doctors);
      }
    } catch (error) {
      console.error("Error fetching doctors:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
    
    // Update search query params in url
    const params = {};
    if (specialty) params.specialty = specialty;
    if (location) params.location = location;
    if (minRating && minRating !== "0") params.minRating = minRating;
    if (day) params.day = day;
    setSearchParams(params);
  }, [specialty, location, minRating, day]);

  const handleReset = () => {
    setSpecialty("");
    setLocation("");
    setMinRating("0");
    setDay("");
  };

  return (
    <>
      <style>{`
        .doctor-list-page {
          padding: 120px 4% 80px 4%;
          min-height: 90vh;
          background: #f8f9fc;
        }
        .page-header {
          text-align: center;
          margin-bottom: 40px;
        }
        .page-header h1 {
          font-size: 36px;
          color: #333;
          font-weight: 800;
          margin-bottom: 10px;
          background: linear-gradient(135deg, #333, #9083d5);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .page-header p {
          color: #666;
          font-size: 16px;
        }
        .filter-panel {
          background: #fff;
          border-radius: 20px;
          padding: 24px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04);
          margin-bottom: 40px;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 20px;
          align-items: flex-end;
          border: 1px solid rgba(144, 131, 213, 0.1);
        }
        .filter-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .filter-group label {
          font-size: 13px;
          font-weight: 700;
          color: #555;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .filter-input {
          padding: 12px 16px;
          border-radius: 12px;
          border: 1.5px solid #e0e0e0;
          font-size: 14px;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
          background: #fdfdfd;
        }
        .filter-input:focus {
          border-color: #9083d5;
          box-shadow: 0 0 0 4px rgba(144, 131, 213, 0.1);
        }
        .rating-slider-container {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .rating-val {
          font-weight: 700;
          color: #9083d5;
          background: rgba(144, 131, 213, 0.1);
          padding: 4px 10px;
          border-radius: 8px;
          font-size: 13px;
          min-width: 32px;
          text-align: center;
        }
        .reset-btn {
          background: #f0eeff;
          color: #9083d5;
          border: none;
          padding: 12px 20px;
          border-radius: 12px;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          transition: background 0.2s, transform 0.1s;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          height: 48px;
        }
        .reset-btn:hover {
          background: #e4e0ff;
          transform: translateY(-2px);
        }
        .doctors-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 30px;
        }
        .no-results {
          grid-column: 1 / -1;
          text-align: center;
          padding: 60px 20px;
          background: #fff;
          border-radius: 20px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.02);
          border: 1px dashed #e0e0e0;
        }
        .no-results h3 {
          font-size: 20px;
          color: #444;
          margin-bottom: 8px;
        }
        .no-results p {
          color: #888;
        }
        .loader-container {
          grid-column: 1 / -1;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 80px 0;
        }
        .loader {
          border: 4px solid #f3f3f3;
          border-top: 4px solid #9083d5;
          border-radius: 50%;
          width: 40px;
          height: 40px;
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>

      <div className="doctor-list-page">
        <div className="page-header">
          <h1>Find Top-Rated Doctors</h1>
          <p>Book real-time appointments with our highly specialized healthcare providers</p>
        </div>

        <div className="filter-panel">
          <div className="filter-group">
            <label>Specialty</label>
            <select
              className="filter-input"
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
            >
              <option value="">All Specialties</option>
              {departmentsArray.map((dept, idx) => (
                <option key={idx} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Location</label>
            <input
              type="text"
              placeholder="e.g., Delhi, New York"
              className="filter-input"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>

          <div className="filter-group">
            <label>Availability Day</label>
            <select
              className="filter-input"
              value={day}
              onChange={(e) => setDay(e.target.value)}
            >
              <option value="">Any Day</option>
              {daysOfWeek.map((d, idx) => (
                <option key={idx} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Minimum Rating</label>
            <div className="rating-slider-container">
              <input
                type="range"
                min="0"
                max="5"
                step="0.5"
                className="filter-input"
                style={{ padding: 0, height: "6px", flex: 1, accentColor: "#9083d5" }}
                value={minRating}
                onChange={(e) => setMinRating(e.target.value)}
              />
              <span className="rating-val">{minRating === "0" ? "Any" : `${minRating}★`}</span>
            </div>
          </div>

          <button className="reset-btn" onClick={handleReset}>
            <FaRedo /> Clear Filters
          </button>
        </div>

        {loading ? (
          <div className="loader-container">
            <div className="loader"></div>
          </div>
        ) : (
          <div className="doctors-grid">
            {doctors.length === 0 ? (
              <div className="no-results">
                <h3>No Doctors Found</h3>
                <p>Try modifying your search criteria or checking back later.</p>
              </div>
            ) : (
              doctors.map((doctor) => (
                <DoctorCard key={doctor._id} doctor={doctor} />
              ))
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default DoctorList;

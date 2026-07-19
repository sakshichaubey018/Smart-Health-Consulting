import React, { useContext, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Context } from "../main";
import axios from "axios";

const AddNewDoctor = () => {
  const { isAuthenticated, setIsAuthenticated } = useContext(Context);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [nic, setNic] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");
  const [password, setPassword] = useState("");
  const [doctorDepartment, setDoctorDepartment] = useState("");
  const [docAvatar, setDocAvatar] = useState("");
  const [docAvatarPreview, setDocAvatarPreview] = useState("");

  const [specialization, setSpecialization] = useState("");
  const [experience, setExperience] = useState("");
  const [fees, setFees] = useState("");
  const [location, setLocation] = useState("");
  const [bio, setBio] = useState("");
  const [availability, setAvailability] = useState([]);
  
  const [newDay, setNewDay] = useState("Monday");
  const [newStartTime, setNewStartTime] = useState("09:00");
  const [newEndTime, setNewEndTime] = useState("17:00");

  const navigateTo = useNavigate();

  const departmentsArray = [
    "Pediatrics",
    "Orthopedics",
    "Cardiology",
    "Neurology",
    "Oncology",
    "Radiology",
    "Physical Therapy",
    "Dermatology",
    "ENT",
  ];

  const handleAvatar = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setDocAvatarPreview(reader.result);
      setDocAvatar(file);
    };
  };

  const addAvailabilitySlot = (e) => {
    e.preventDefault();
    setAvailability((prev) => [
      ...prev,
      { day: newDay, startTime: newStartTime, endTime: newEndTime }
    ]);
  };

  const removeAvailabilitySlot = (indexToRemove) => {
    setAvailability((prev) => prev.filter((_, idx) => idx !== indexToRemove));
  };

  const handleAddNewDoctor = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("firstName", firstName);
      formData.append("lastName", lastName);
      formData.append("email", email);
      formData.append("phone", phone);
      formData.append("password", password);
      formData.append("nic", nic);
      formData.append("dob", dob);
      formData.append("gender", gender);
      formData.append("doctorDepartment", doctorDepartment);
      formData.append("docAvatar", docAvatar);
      formData.append("specialization", specialization);
      formData.append("experience", experience);
      formData.append("fees", fees);
      formData.append("location", location);
      formData.append("bio", bio);
      formData.append("availability", JSON.stringify(availability));

      await axios
        .post("http://localhost:5000/api/v1/user/doctor/addnew", formData, {
          withCredentials: true,
          headers: { "Content-Type": "multipart/form-data" },
        })
        .then((res) => {
          toast.success(res.data.message);
          setIsAuthenticated(true);
          navigateTo("/");
          setFirstName("");
          setLastName("");
          setEmail("");
          setPhone("");
          setNic("");
          setDob("");
          setGender("");
          setPassword("");
          setSpecialization("");
          setExperience("");
          setFees("");
          setLocation("");
          setBio("");
          setAvailability([]);
        });
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  if (!isAuthenticated) {
    return <Navigate to={"/login"} />;
  }
  return (
    <section className="page">
      <section className="container add-doctor-form">
        <img src="/logo.png" alt="logo" className="logo"/>
        <h1 className="form-title">REGISTER A NEW DOCTOR</h1>
        <form onSubmit={handleAddNewDoctor}>
          <div className="first-wrapper">
            <div>
              <img
                src={
                  docAvatarPreview ? `${docAvatarPreview}` : "/docHolder.jpg"
                }
                alt="Doctor Avatar"
              />
              <input type="file" onChange={handleAvatar} />
            </div>
            <div>
              <input
                type="text"
                placeholder="First Name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
              <input
                type="text"
                placeholder="Last Name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
              <input
                type="text"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <input
                type="number"
                placeholder="Mobile Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <input
                type="number"
                placeholder="NIC"
                value={nic}
                onChange={(e) => setNic(e.target.value)}
              />
              <input
                type={"date"}
                placeholder="Date of Birth"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
              />
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <select
                value={doctorDepartment}
                onChange={(e) => {
                  setDoctorDepartment(e.target.value);
                }}
              >
                <option value="">Select Department/Specialty</option>
                {departmentsArray.map((depart, index) => {
                  return (
                    <option value={depart} key={index}>
                      {depart}
                    </option>
                  );
                })}
              </select>
              <input
                type="text"
                placeholder="Doctor's Specialization (e.g. Pediatric Surgeon)"
                value={specialization}
                onChange={(e) => setSpecialization(e.target.value)}
              />
              <input
                type="number"
                placeholder="Years of Experience"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
              />
              <input
                type="number"
                placeholder="Consultation Fee ($)"
                value={fees}
                onChange={(e) => setFees(e.target.value)}
              />
              <input
                type="text"
                placeholder="Clinic Location (City, Country)"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
              <textarea
                placeholder="Brief Biography / Bio"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={3}
                style={{ width: "100%", padding: "12px 15px", borderRadius: "5px", border: "1px solid #ccc", outline: "none", fontSize: "14px", color: "#333", background: "#fff", boxSizing: "border-box", marginBottom: "10px" }}
              />

              {/* Availability Slot Builder */}
              <div style={{ border: "1px solid #e0e0e0", borderRadius: "10px", padding: "15px", margin: "15px 0", textAlign: "left" }}>
                <h5 style={{ margin: "0 0 10px 0", color: "#333", fontWeight: 700, fontSize: "14px" }}>Weekly Availability Schedule</h5>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "center", marginBottom: "12px" }}>
                  <select value={newDay} onChange={(e) => setNewDay(e.target.value)} style={{ flex: 1, padding: "8px", borderRadius: "6px", border: "1px solid #ccc", background: "#fff", height: "38px" }}>
                    <option value="Monday">Monday</option>
                    <option value="Tuesday">Tuesday</option>
                    <option value="Wednesday">Wednesday</option>
                    <option value="Thursday">Thursday</option>
                    <option value="Friday">Friday</option>
                    <option value="Saturday">Saturday</option>
                    <option value="Sunday">Sunday</option>
                  </select>
                  <input type="time" value={newStartTime} onChange={(e) => setNewStartTime(e.target.value)} style={{ padding: "8px", borderRadius: "6px", border: "1px solid #ccc", height: "38px" }} />
                  <input type="time" value={newEndTime} onChange={(e) => setNewEndTime(e.target.value)} style={{ padding: "8px", borderRadius: "6px", border: "1px solid #ccc", height: "38px" }} />
                  <button type="button" onClick={addAvailabilitySlot} style={{ background: "#9083d5", color: "#fff", border: "none", padding: "8px 12px", borderRadius: "6px", cursor: "pointer", fontSize: "12px", height: "38px", fontWeight: "700" }}>+ Add Slot</button>
                </div>
                {availability.length > 0 ? (
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    {availability.map((item, idx) => (
                      <div key={idx} style={{ display: "flex", justifyContent: "space-between", background: "#f8f9fa", padding: "8px 12px", borderRadius: "6px", fontSize: "13px", alignItems: "center", border: "1px solid #eee" }}>
                        <span><strong>{item.day}:</strong> {item.startTime} - {item.endTime}</span>
                        <button type="button" onClick={() => removeAvailabilitySlot(idx)} style={{ background: "none", border: "none", color: "#e74c3c", cursor: "pointer", fontWeight: "700", fontSize: "14px" }}>✕</button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p style={{ color: "#aaa", fontSize: "12px", margin: 0, fontStyle: "italic" }}>No availability slots added yet.</p>
                )}
              </div>

              <button type="submit">Register New Doctor</button>
            </div>
          </div>
        </form>
      </section>
    </section>
  );
};

export default AddNewDoctor;

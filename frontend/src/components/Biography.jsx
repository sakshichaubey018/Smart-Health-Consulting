import React from "react";

const Biography = ({imageUrl}) => {
  return (
    <>
      <div className="container biography">
        <div className="banner">
          <img src={imageUrl} alt="whoweare" />
        </div>
        <div className="banner">
          <p>Biography</p>
          <h3>Who We Are</h3>
          <p>
            At ZeeCare Medical Institute, we believe that health is the foundation of a vibrant life. Founded with a vision to revolutionize clinical healthcare, our institute integrates advanced diagnostic technologies with compassionate patient care.
          </p>
          <p>We are dedicated to providing world-class medical services across multiple specialties including Pediatrics, Cardiology, Neurology, and Orthopedics. Our board-certified specialists work collaboratively to ensure every patient receives personalized and comprehensive care.</p>
          <p>We pride ourselves on our state-of-the-art infrastructure, patient-centric workflow, and a team that genuinely listens. Whether booking a routine consultation or managing complex treatments, ZeeCare is your trusted partner in health and wellness.</p>
        </div>
      </div>
    </>
  );
};

export default Biography;

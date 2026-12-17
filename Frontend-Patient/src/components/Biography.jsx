import React from "react";

const Biography = ({ imageUrl }) => {
  return (
    <div className="container biography">
      <div className="banner">
        <img src={imageUrl} alt="About" />
      </div>

      <div className="banner">
        <p>Biography</p>
        <h3>Who We Are</h3>
        <p>
          We are a team of four enthusiastic B.Tech Computer Science and
        Engineering students from Maharishi Markandeshwar (Deemed to be
        University), Mullana, currently pursuing our 5th semester.
        Our team consists of Gurpreet Singh, Parth Deswal, Abhishek Shah,
        and Prince Kumar.

        </p>
        <p>
          We came together to develop this Hospital Management System as
        an academic project with the vision of simplifying hospital
        operations through technology.
        </p>
        <p>
          Our goal is to provide a user-friendly platform that helps
        manage patient records, doctor information, appointments, and
        other essential healthcare services efficiently.
        </p>
        <p>
          We believe in teamwork, innovation, and using our technical
        knowledge to create meaningful digital solutions.
        </p>
      </div>
    </div>
  );
};

export default Biography;

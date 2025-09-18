import React from "react";

function About() {
  return (
    <div className="container my-5">
      <div className="row align-items-center">
        <div className="col-md-6 mb-4 mb-md-0">
          <img
            src="imgs/ab.jpg"
            alt="About Us"
            className="img-fluid rounded shadow"
          />
        </div>

        <div className="col-md-6">
          <h2 className="mb-3">About Us</h2>
          <p className="text-muted">
            Welcome to <strong>Neo Tech </strong>, we believe in empowering students with the skills and knowledge required to thrive in today’s fast-changing world of technology. Our platform is built to provide a seamless learning experience where innovation meets education.
          </p>
          <p className="text-muted">
            We specialize in delivering industry-focused training programs across emerging technologies, ensuring students gain both theoretical understanding and practical expertise. Along with expert-led classes, we conduct regular assessments and certification exams to help learners track progress and validate their skills.
          </p>
          <p className="text-muted">
           Our strong affiliation with leading companies bridges the gap between academics and industry. This partnership not only enhances the quality of our curriculum but also opens doors for internships, placements, and real-world projects for our students.
          </p>
          <button className="btn btn-outline-warning btn-lg btn-block">Connect with us</button>
        </div>
      </div>

      <div className="row mt-5">
        <div className="col-md-4 text-center">
          <h4>Our Mission</h4>
          <p className="text-muted">
            To empower students with cutting-edge knowledge and practical skills, fostering lifelong learning and preparing them to excel in the ever-evolving technology landscape.
       </p>
        </div>
        <div className="col-md-4 text-center">
          <h4>Our Vision</h4>
          <p className="text-muted">
            To become a leading global learning hub that nurtures innovation, promotes industry collaboration, and transforms learners into leaders who shape the future of technology.
          </p>
        </div>
        <div className="col-md-4 text-center">
          <h4>Our Values</h4>
          <p className="text-muted">
           We believe in integrity, transparency, innovation, and continuous learning — building trust with partners while nurturing talent within our students.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
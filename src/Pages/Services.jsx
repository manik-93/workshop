import React from "react";

function Services() {
  return (
    <div className="container my-5">
      {/* Intro Section */}
      <div className="row align-items-center">
        <div className="col-md-6 mb-4 mb-md-0">
          <img
            src="imgs/ss2.png"
            alt="Our Services"
            className="img-fluid rounded-4 shadow-lg"
          />
        </div>

        <div className="col-md-6">
          <h2 className="mb-3 text-primary">Our Services</h2>
          <p className="text-muted fs-5">
            At <strong>Neo Tech Training Institute</strong>, we provide
            technology-driven training programs designed to empower students
            with the latest industry skills. From learning modules to
            certifications, our services focus on building a strong foundation
            for your career.
          </p>
          <button className="btn btn-lg mt-3 shadow-sm" style={{ backgroundColor: "#A3C9F9", color: "#fff" }}>
            Explore More
          </button>
        </div>
      </div>

      {/* Services Grid */}
      <div className="row mt-5">
        <div className="col-md-4 text-center mb-4">
          <div className="p-4 rounded-4 shadow-sm" style={{ backgroundColor: "#FDE2E4" }}>
            <img src="/imgs/register.jpg" alt="Certification Courses" className="img-fluid mb-3 rounded-3" />
            <h4>Certification Courses</h4>
            <p className="text-muted">
              Industry-recognized certifications in emerging technologies like
              Cloud, AI, Data Science, and Cybersecurity.
            </p>
          </div>
        </div>

        <div className="col-md-4 text-center mb-4">
          <div className="p-4 rounded-4 shadow-sm" style={{ backgroundColor: "#E2F0CB" }}>
            <img src="/imgs/c12.jpg" alt="Workshops" className="img-fluid mb-3 rounded-3" />
            <h4>Workshops & Bootcamps</h4>
            <p className="text-muted">
              Hands-on learning sessions guided by industry experts to strengthen
              practical knowledge and skills.
            </p>
          </div>
        </div>

        <div className="col-md-4 text-center mb-4">
          <div className="p-4 rounded-4 shadow-sm" style={{ backgroundColor: "#C7CEEA" }}>
            <img src="/imgs/cn.jpg"alt="Online Learning" className="img-fluid mb-3 rounded-3" />
            <h4>Online Learning</h4>
            <p className="text-muted">
              Flexible self-paced programs with video lectures, study materials,
              and live Q&A support. With techinal hands -on workshop monthly
            </p>
          </div>
        </div>
      </div>

      <div className="row mt-4">
        <div className="col-md-4 text-center mb-4">
          <div className="p-4 rounded-4 shadow-sm" style={{ backgroundColor: "#FFF1C1" }}>
            <img src="/imgs/ss.png  " alt="Industry Exams" className="img-fluid mb-3 rounded-3" />
            <h4>Exams & Assessments</h4>
            <p className="text-muted">
              Regular assessments and mock tests to evaluate knowledge and
              prepare for industry certifications, with reallistic exam environment.
            </p>
          </div>
        </div>

        <div className="col-md-4 text-center mb-4">
          <div className="p-4 rounded-4 shadow-sm" style={{ backgroundColor: "#D0F4DE" }}>
            <img src="/imgs/n2.jpg" alt="Career Support" className="img-fluid mb-3 rounded-3" />
            <h4>Career Support</h4>
            <p className="text-muted">
              Resume building, interview preparation, and placement assistance
              through our corporate affiliations.
            </p>
          </div>
        </div>

        <div className="col-md-4 text-center mb-4">
          <div className="p-4 rounded-4 shadow-sm" style={{ backgroundColor: "#FFDAC1" }}>
            <img src="/imgs/n11.jpg" alt="Corporate Training" className="img-fluid mb-3 rounded-3" />
            <h4>Corporate Training</h4>
            <p className="text-muted">
              Customized training solutions for businesses to upskill teams in
              cutting-edge technologies.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Services;

import React, { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mob: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };

  // Validate inputs
  const validate = () => {
    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email address";
    }

    if (!formData.mob.trim()) {
      newErrors.mob = "Mobile number is required";
    } else if (!/^[0-9]{10}$/.test(formData.mob)) {
      newErrors.mob = "Enter a valid 10-digit number";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.length < 5) {
      newErrors.message = "Message should be at least 5 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("Form submitted successfully!");
      console.log("Form Data:", formData);
      setFormData({ name: "", email: "", mob: "", message: "" }); // Clear form
    }
  };

  // Handle clear button
  const handleClear = () => {
    setFormData({ name: "", email: "", mob: "", message: "" });
    setErrors({});
  };

  return (
    <div>
      <div className="container my-3">
        <div className="row align-items-center">
          <div className="col-md-6">
            <h2 className="text-muted">Contact</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="name" className="form-label">
                  Enter Name
                </label>
                <input
                  type="text"
                  className={`form-control ${errors.name ? "is-invalid" : ""}`}
                  id="name"
                  placeholder="Enter name here"
                  autoComplete="off"
                  value={formData.name}
                  onChange={handleChange}
                />
                {errors.name && <div className="invalid-feedback">{errors.name}</div>}
              </div>

              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  Enter Email Address
                </label>
                <input
                  type="email"
                  className={`form-control ${errors.email ? "is-invalid" : ""}`}
                  id="email"
                  placeholder="Enter email here"
                  autoComplete="off"
                  value={formData.email}
                  onChange={handleChange}
                />
                {errors.email && <div className="invalid-feedback">{errors.email}</div>}
              </div>

              <div className="mb-3">
                <label htmlFor="mob" className="form-label">
                  Enter Mobile Number
                </label>
                <input
                  type="text"
                  className={`form-control ${errors.mob ? "is-invalid" : ""}`}
                  id="mob"
                  placeholder="Enter valid mobile number"
            
                  value={formData.mob}
                  onChange={handleChange}
                />
                {errors.mob && <div className="invalid-feedback">{errors.mob}</div>}
              </div>

              <div className="mb-3">
                <label htmlFor="message" className="form-label">
                  Enter Message
                </label>
                <textarea
                  id="message"
                  className={`form-control ${errors.message ? "is-invalid" : ""}`}
                  rows="3"
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
                {errors.message && <div className="invalid-feedback">{errors.message}</div>}
              </div>

              <button type="submit" className="btn pastel-btn me-2">
                Send Message
              </button>

              <button
                type="button"
                className="btn pastel-btn pastel-btn-accent mt-2 mt-lg-0"
                onClick={handleClear}
              >
                Clear
              </button>
            </form>
          </div>

          <div className="col-md-6">
            <img
              src="imgs/cn2.jpg"
              className="img-fluid img-thumbnail shadow"
              alt="Contact"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;

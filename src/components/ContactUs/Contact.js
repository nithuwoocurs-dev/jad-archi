import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="bg-white min-vh-100">
      {/* ===== Header Banner ===== */}
  <header
  className="w-100 d-flex align-items-center justify-content-center text-white"
  style={{
    height: "40vh",
    background: `
      linear-gradient(to right, #e5e5e5, #1b1b1b),
      url('https://www.transparenttextures.com/patterns/noise.png')
    `,
    backgroundBlendMode: "multiply",
    backgroundSize: "auto",
    backgroundRepeat: "repeat",
  }}
>
  <div className="text-uppercase fw-medium small">
    Home / Contact Us
  </div>
</header>





      {/* ===== Contact Form Section ===== */}
      <main className="container my-5">
        <h1 className="text-center mb-5 fw-bold">CONTACT US!</h1>

        <form onSubmit={handleSubmit} className="mx-auto" style={{ maxWidth: "600px" }}>
          {/* Name Field */}
          <div className="mb-4 row align-items-center">
            <label htmlFor="name" className="col-sm-3 col-form-label fw-bold">
              Name:
            </label>
            <div className="col-sm-9">
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-control rounded-pill"
                required
              />
            </div>
          </div>

          {/* Phone Field */}
          <div className="mb-4 row align-items-center">
            <label htmlFor="phone" className="col-sm-3 col-form-label fw-bold">
              Phone No:
            </label>
            <div className="col-sm-9">
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="form-control rounded-pill"
                required
              />
            </div>
          </div>

          {/* Email Field */}
          <div className="mb-4 row align-items-center">
            <label htmlFor="email" className="col-sm-3 col-form-label fw-bold">
              Email ID:
            </label>
            <div className="col-sm-9">
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="form-control rounded-pill"
                required
              />
            </div>
          </div>

          {/* Subject Field */}
          <div className="mb-4 row">
            <label htmlFor="subject" className="col-sm-3 col-form-label fw-bold pt-2">
              Subject:
            </label>
            <div className="col-sm-9">
              <textarea
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                rows="5"
                className="form-control rounded-4"
                required
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="text-center pt-3">
  <button
    type="submit"
    className="btn text-white rounded-pill px-5 py-2 border-0"
    style={{
      background: "linear-gradient(to right, #d4af37, #b8860b)", // rich gold gradient
      boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
      transition: "all 0.3s ease",
    }}
    onMouseEnter={(e) =>
      (e.target.style.background =
        "linear-gradient(to right, #e5c86c, #c79b2e)")
    }
    onMouseLeave={(e) =>
      (e.target.style.background =
        "linear-gradient(to right, #d4af37, #b8860b)")
    }
  >
    Submit
  </button>
</div>

        </form>
      </main>

      
    </div>
  );
};

export default Contact;

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPhone,
  faEnvelope,
  faMapMarkerAlt,
} from "@fortawesome/free-solid-svg-icons";

const ContactUsSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState({ name: "", email: "", message: "" });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = { name: "", email: "", message: "" };
    let isValid = true;

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
      isValid = false;
    }
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Valid email is required";
      isValid = false;
    }
    if (!formData.message.trim()) {
      newErrors.message = "Message cannot be empty";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      alert("Form submitted successfully!");
      setFormData({ name: "", email: "", message: "" });
    }
  };

  return (
    <section className="contact-section-puja position-relative py-5">
      {/* Floating Diyas */}
      <div className="diyas">
        <div className="diya diya-1"></div>
        <div className="diya diya-2"></div>
        <div className="diya diya-3"></div>
      </div>

      <div className="container">
        <h2 className="text-center mb-5 text-gold">Contact Sudivya Store</h2>
        <div className="row g-5">
          {/* Contact Info */}
          <div className="col-md-5">
            <div className="mb-4">
              <FontAwesomeIcon
                icon={faMapMarkerAlt}
                className="text-gold me-2"
              />
              <strong>Address:</strong> 123, Sudivya Street, City, India
            </div>
            <div className="mb-4">
              <FontAwesomeIcon icon={faPhone} className="text-gold me-2" />
              <strong>Phone:</strong> +91 9876543210
            </div>
            <div className="mb-4">
              <FontAwesomeIcon icon={faEnvelope} className="text-gold me-2" />
              <strong>Email:</strong> contact@sudivya.com
            </div>

            <div className="map-container mt-4 rounded shadow-sm overflow-hidden">
              <iframe
                title="Sudivya Store Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.555!2d72.8777!3d19.0760!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7ce5a57c0f1e7%3A0x96e24ee3e9e1c1a1!2sMumbai%2C%20Maharashtra%2C%20India!5e0!3m2!1sen!2sin!4v169443567!5m2!1sen!2sin"
                width="100%"
                height="250"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              ></iframe>
            </div>
          </div>

          {/* Contact Form */}
          <div className="col-md-7">
            <form
              onSubmit={handleSubmit}
              className="contact-form-puja p-4 rounded shadow-lg"
            >
              <div className="form-floating mb-3">
                <input
                  type="text"
                  className={`form-control ${errors.name ? "is-invalid" : ""}`}
                  id="name"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                />
                <label htmlFor="name">Name</label>
                {errors.name && (
                  <div className="invalid-feedback">{errors.name}</div>
                )}
              </div>

              <div className="form-floating mb-3">
                <input
                  type="email"
                  className={`form-control ${errors.email ? "is-invalid" : ""}`}
                  id="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                />
                <label htmlFor="email">Email</label>
                {errors.email && (
                  <div className="invalid-feedback">{errors.email}</div>
                )}
              </div>

              <div className="form-floating mb-3">
                <textarea
                  className={`form-control ${
                    errors.message ? "is-invalid" : ""
                  }`}
                  id="message"
                  name="message"
                  placeholder="Your Message"
                  style={{ height: "150px" }}
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
                <label htmlFor="message">Message</label>
                {errors.message && (
                  <div className="invalid-feedback">{errors.message}</div>
                )}
              </div>

              <button
                type="submit"
                className="btn btn-gold btn-lg rounded-pill shadow"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUsSection;

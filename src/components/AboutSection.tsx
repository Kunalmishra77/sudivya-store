import React from "react";
import { useNavigate } from "react-router-dom"; // <-- import useNavigate

const AboutSection: React.FC = () => {
  const navigate = useNavigate(); // <-- initialize navigate

  return (
    <section className="about-section py-3">
      <h2 className=" mb-4 text-center">About Us</h2>
      <div className="container">
        <div className="row align-items-center">
          {/* Left Image */}
          <div className="col-lg-6 mb-4 mb-lg-0">
            <div className="about-image-wrapper">
              <img
                src="./images/aboutbanner.jpeg"
                alt="About Us"
                className="img-fluid rounded-4 shadow-lg"
              />
              <div className="about-badge shadow">
                <h3 className="mb-0 fw-bold">10+</h3>
                <p className="mb-0">Years of Excellence</p>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="col-lg-6">
            <h2 className="fw-bold mb-3">Who We Are</h2>
            <p className="lead text-muted">
              At <span className="text-primary fw-bold">Sudivya Store</span>, we believe shopping should be more than just buying products – it should be an experience.  
            </p>
            <p>
              From carefully curated collections to a seamless shopping journey,
              our goal is to deliver not only quality but also trust. Each product
              is handpicked to bring you closer to what you love, with a touch of
              elegance and reliability.
            </p>

            <div className="row mt-4">
              <div className="col-sm-6 mb-3">
                <div className="p-3 bg-light rounded-4 shadow-sm h-100">
                  <h5 className="fw-bold">Our Mission</h5>
                  <p className="mb-0 text-muted">
                    To provide top-quality products while ensuring customer
                    satisfaction through trust and excellence.
                  </p>
                </div>
              </div>
              <div className="col-sm-6 mb-3">
                <div className="p-3 bg-light rounded-4 shadow-sm h-100">
                  <h5 className="fw-bold">Our Vision</h5>
                  <p className="mb-0 text-muted">
                    To become a global brand that sets the standard for premium
                    shopping experiences.
                  </p>
                </div>
              </div>
            </div>

            {/* Navigate to shop page on click */}
            <button
              className="btn btn-primary btn-lg mt-3 rounded-pill shadow"
              onClick={() => navigate("/shop")}
            >
              Explore Our Collection
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

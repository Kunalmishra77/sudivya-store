import React from "react";
import AboutSection from "../components/AboutSection";
import aboutbanner from "../image/aboutbanner.jpg"; // image ko src/assets/images me rakho

const AboutPage: React.FC = () => {
  return (
    <>
      {/* Hero Banner */}
      <section
        className="about-hero d-flex align-items-center justify-content-center text-center text-white"
        style={{
          height: "50vh",
          background: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${aboutbanner}) center/cover no-repeat`,
        }}
      >
        <div>
          <h1 className="display-4 fw-bold">SUDIVYA</h1>
          <p className="lead">
            Discover our story, mission, and the passion behind Sudivya
          </p>
        </div>
      </section>

      {/* About Section */}
      <AboutSection />
    </>
  );
};

export default AboutPage;

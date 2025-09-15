import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AboutSection from "../components/AboutSection";
import HeroSlider from "../components/HeroSlider";
import ProductCard from "../components/ProducrCard";
import TestimonialSection from "../components/TestimonialSection";
import CategorySection from "../components/CategorySection";
import { products } from "../data/products";
import ContactUsSection from "../components/ContactUsSection";

function HomePage() {
  const INITIAL_COUNT = 6; // Sirf 6 featured products
  const [visibleCount] = useState(INITIAL_COUNT);
  const navigate = useNavigate();

  return (
    <div>
      <HeroSlider />
      <CategorySection />

      <div className="container py-5">
        <h2 className="text-center text-gold mb-4">Featured Products</h2>
        <div className="row g-4">
          {products.slice(0, visibleCount).map((p) => (
            <div className="col-md-4 col-sm-6" key={p.id}>
              <ProductCard product={p} />
            </div>
          ))}
        </div>

        {/* View All Products Button */}
        <div className="text-center mt-4">
          <button
            className="btn btn-lg"
            onClick={() => navigate("/shop")}
            style={{
              background: "linear-gradient(90deg, #ff416c, #ff4b2b)",
              color: "#fff",
              fontWeight: 600,
              borderRadius: "12px",
              padding: "12px 40px",
              boxShadow: "0 6px 14px rgba(255, 65, 108, 0.4)",
              transition: "all 0.3s ease",
            }}
          >
            View All Products →
          </button>
        </div>
      </div>

      <AboutSection />
      <TestimonialSection />
      <ContactUsSection />
    </div>
  );
}

export default HomePage;

import { useState } from "react";
import { products } from "../data/products";
import ProductCard from "../components/ProducrCard";

function ShopPage() {
  // Shuruat mein jitne product dikhane hain
  const INITIAL_COUNT = 9;
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);

  const handleShowMore = () => {
    setVisibleCount((prev) => Math.min(prev + INITIAL_COUNT, products.length));
  };

  const handleShowLess = () => {
    setVisibleCount(INITIAL_COUNT);
    // agar chaho to visibleCount ko kisi aur se bhi reset kar sakte ho
  };

  return (
    <div className="container mt-5 py-5">
      <h2 className="text-center text-gold mb-4">Our Products</h2>
      <div className="row g-4">
        {products.slice(0, visibleCount).map((p) => (
          <div className="col-md-4 col-sm-6" key={p.id}>
            <ProductCard product={p} />
          </div>
        ))}
      </div>

      {/* Buttons for Show More / Show Less */}
      <div className="text-center mt-4">
        {visibleCount < products.length && (
          <button
            className="btn btn-lg me-2"
            onClick={handleShowMore}
            style={{
              background: "linear-gradient(90deg, #ff416c, #ff4b2b)",
              color: "#fff",
              fontWeight: 600,
              borderRadius: "10px",
              padding: "10px 30px",
              boxShadow: "0 4px 12px rgba(255, 65, 108, 0.4)",
              transition: "all 0.3s ease",
            }}
          >
            Show More
          </button>
        )}

        {visibleCount > INITIAL_COUNT && (
          <button
            className="btn btn-lg btn-outline-secondary"
            onClick={handleShowLess}
            style={{
              background: "linear-gradient(90deg, #ff416c, #ff4b2b)",
              color: "#000",
              fontWeight: 600,
              borderRadius: "10px",
              padding: "10px 30px",
              boxShadow: "0 4px 12px rgba(255, 65, 108, 0.4)",
              transition: "all 0.3s ease",
            }}
          >
            Show Less
          </button>
        )}
      </div>
    </div>
  );
}

export default ShopPage;

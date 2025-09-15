import { Link } from "react-router-dom";

const categories = [
  { id: 1, name: "Puja Items", image: "/images/category1.jpeg" },
  { id: 2, name: "Jewelry", image: "/images/category3.jpeg" },
  { id: 3, name: "Home Decor", image: "/images/category2.jpeg" },
  { id: 4, name: "Jewelry", image: "/images/category3.jpeg" },
];

function CategorySection() {
  return (
    <div className="container py-4">
      <h2 className="text-center mb-4 text-gold" data-aos="fade-up">
        Shop by Category
      </h2>
      <div className="row">
        {categories.map((cat) => (
          <div key={cat.id} className="col-sm-6 col-md-3 mb-4" data-aos="zoom-in">
            <Link to="/shop" className="text-decoration-none">
              <div className="category-card position-relative">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="img-fluid rounded shadow"
                />
                <div className="category-overlay d-flex justify-content-center align-items-center">
                  <h3 className="text-gold fw-bold">{cat.name}</h3>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CategorySection;

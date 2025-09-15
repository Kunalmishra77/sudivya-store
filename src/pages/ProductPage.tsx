import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCartPlus,
  faHeart,
  faBolt,
  faStar,
  faShieldHalved,
  faTruckFast,
  faLeaf,
  faPaw,
} from "@fortawesome/free-solid-svg-icons";
import { products, ProductType, Review } from "../data/products"; // ✅ single source of data

const PLACEHOLDER = "/images/product11.jpg";

const ProductPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch();

  const productId = id ? Number(id) : NaN;
  const product = products.find((p) => p.id === productId);

  // ✅ hooks always at top-level
  const [mainImage, setMainImage] = useState<string>(
    product?.images?.[0] ?? product?.image ?? PLACEHOLDER
  );
  const [zoom, setZoom] = useState(false);
  const [wishlistAdded, setWishlistAdded] = useState(false);
  const [activeTab, setActiveTab] = useState<
    "description" | "specs" | "reviews"
  >("description");

  if (!product) {
    return (
      <div className="container py-5 text-center">
        <h2 className="text-danger">Product Not Found</h2>
        <p className="text-muted">
          The product you are looking for does not exist.
        </p>
        <Link to="/" className="btn btn-primary mt-3">
          Back to Shop
        </Link>
      </div>
    );
  }

  const imgs =
    product.images && product.images.length > 0
      ? product.images
      : product.image
      ? [product.image]
      : [PLACEHOLDER];

  const reviews: Review[] = product.reviews ?? [];
  const avgRating =
    reviews.length > 0
      ? reviews.reduce((a, r) => a + (r.rating || 0), 0) / reviews.length
      : 0;

  const handleAddToCart = () => {
    try {
      dispatch<any>({
        type: "cart/addToCart",
        payload: { ...product, quantity: 1 },
      });
      dispatch<any>({
        type: "notification/showNotification",
        payload: `${product.name} added to cart`,
      });
    } catch (err) {
      console.error("Add to cart failed", err);
    }
  };

  const handleWishlist = () => {
    try {
      dispatch<any>({ type: "wishlist/addToWishlist", payload: product });
      setWishlistAdded(true);
      setTimeout(() => setWishlistAdded(false), 2000);
    } catch (err) {
      console.error("Wishlist action failed", err);
    }
  };

  // Recommended products ko filter karo
  const recommendedList = products.filter(
    (p) => p.id !== product.id && p.category === product.category
  );

  return (
    <div className="container mt-5 py-5">
      <div className="row">
        {/* Left: Images */}
        <div className="col-md-6 mb-4 text-center">
          <div
            className="border rounded shadow bg-white overflow-hidden position-relative"
            style={{ cursor: zoom ? "zoom-out" : "zoom-in" }}
            onMouseEnter={() => setZoom(true)}
            onMouseLeave={() => setZoom(false)}
            onClick={() => setZoom((z) => !z)}
          >
            <img
              src={mainImage}
              alt={product.name}
              className="img-fluid"
              style={{
                transform: zoom ? "scale(1.25)" : "scale(1)",
                transition: "transform 0.4s ease",
                maxHeight: "520px",
                width: "100%",
                objectFit: "cover",
              }}
            />
          </div>

          <div className="d-flex flex-wrap gap-2 mt-3 justify-content-center">
            {imgs.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`${product.name} thumb ${i}`}
                className={`img-thumbnail shadow-sm ${
                  mainImage === img ? "border border-3 border-primary" : ""
                }`}
                style={{
                  width: 75,
                  height: 75,
                  objectFit: "cover",
                  cursor: "pointer",
                }}
                onClick={() => setMainImage(img)}
              />
            ))}
          </div>
        </div>

        {/* Right: Info */}
        <div className="col-md-6">
          <h2 className="fw-bold">{product.name}</h2>
          <p className="lead text-muted">{product.description}</p>

          <div className="d-flex align-items-center gap-2 mb-2">
            <span className="h4 text-danger fw-bold">₹{product.price}</span>
            <span className="text-decoration-line-through text-muted">
              ₹{product.price + 200}
            </span>
            <span className="badge bg-success">Save ₹200</span>
          </div>

          <div className="mb-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <FontAwesomeIcon
                key={i}
                icon={faStar}
                className={
                  i < Math.round(avgRating)
                    ? "text-warning me-1"
                    : "text-secondary me-1"
                }
              />
            ))}
            <small className="text-muted"> ({reviews.length} Reviews)</small>
          </div>

          <div className="d-flex gap-3 mb-4 flex-wrap">
            <button className="btn btn-danger" onClick={handleAddToCart}>
              <FontAwesomeIcon icon={faCartPlus} /> Add to Cart
            </button>

            <button
              className={
                wishlistAdded ? "btn btn-secondary" : "btn btn-outline-danger"
              }
              onClick={handleWishlist}
            >
              <FontAwesomeIcon icon={faHeart} />{" "}
              {wishlistAdded ? "Wishlisted" : "Add to Wishlist"}
            </button>

            <button
              className="btn btn-success"
              onClick={() =>
                dispatch<any>({
                  type: "cart/addToCart",
                  payload: { ...product, quantity: 1 },
                })
              }
            >
              <FontAwesomeIcon icon={faBolt} /> Buy Now
            </button>
          </div>

          {product.highlights && (
            <>
              <h5>Highlights</h5>
              <ul className="text-muted">
                {product.highlights.map((h, idx) => (
                  <li key={idx}>{h}</li>
                ))}
              </ul>
            </>
          )}

          {product.specifications && (
            <>
              <h5>Specifications</h5>
              <table className="table table-bordered">
                <tbody>
                  {Object.entries(product.specifications).map(([k, v], i) => (
                    <tr key={i}>
                      <td className="fw-bold text-capitalize">{k}</td>
                      <td>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-5">
        <ul className="nav nav-tabs">
          <li className="nav-item">
            <button
              className={`nav-link ${
                activeTab === "description" ? "active" : ""
              }`}
              onClick={() => setActiveTab("description")}
            >
              Description
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === "specs" ? "active" : ""}`}
              onClick={() => setActiveTab("specs")}
            >
              Specifications
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === "reviews" ? "active" : ""}`}
              onClick={() => setActiveTab("reviews")}
            >
              Reviews
            </button>
          </li>
        </ul>

        <div className="border p-3 bg-light">
          {activeTab === "description" && <p>{product.description}</p>}

          {activeTab === "specs" && product.specifications && (
            <ul>
              {Object.entries(product.specifications).map(([k, v], i) => (
                <li key={i}>
                  <strong>{k}:</strong> {v}
                </li>
              ))}
            </ul>
          )}

          {activeTab === "reviews" && (
            <div>
              {reviews.length === 0 && (
                <p className="text-muted">No reviews yet.</p>
              )}
              {reviews.map((r, idx) => (
                <div
                  key={idx}
                  className="border rounded p-3 mb-2 bg-white shadow-sm"
                >
                  <div className="mb-1">
                    {Array.from({ length: r.rating }).map((_, j) => (
                      <FontAwesomeIcon
                        key={j}
                        icon={faStar}
                        className="text-warning me-1"
                      />
                    ))}
                  </div>
                  <strong>{r.user}</strong>
                  <p>{r.comment ?? r.text ?? ""}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recommended Section - Infinite Marquee */}
      <div className="mt-5">
        <h4>Recommended Products</h4>
        {recommendedList.length === 0 ? (
          <p className="text-muted">No recommendations.</p>
        ) : (
          <div className="marquee-container">
            <div className="marquee-track">
              {[...recommendedList, ...recommendedList].map((rec, idx) => (
                <Link
                  to={`/product/${rec.id}`}
                  key={idx}
                  className="text-decoration-none text-dark"
                >
                  <div className="card marquee-card shadow h-100">
                    <img
                      src={rec.images?.[0] ?? rec.image ?? PLACEHOLDER}
                      alt={rec.name ?? "product"}
                      className="card-img-top"
                      style={{ height: 200, objectFit: "cover" }}
                    />
                    <div className="card-body text-center">
                      <h6>{rec.name}</h6>
                      <p className="text-danger fw-bold">₹{rec.price}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Badges */}
      <div className="row text-center mt-5 g-4">
        <div className="col-md-3">
          <FontAwesomeIcon
            icon={faShieldHalved}
            size="2x"
            className="text-info"
          />
          <p>SSL Secured Website</p>
        </div>
        <div className="col-md-3">
          <FontAwesomeIcon
            icon={faTruckFast}
            size="2x"
            className="text-success"
          />
          <p>Free Shipping & Same Day Dispatch</p>
        </div>
        <div className="col-md-3">
          <FontAwesomeIcon icon={faLeaf} size="2x" className="text-success" />
          <p>Nature Based – Zero Side Effects</p>
        </div>
        <div className="col-md-3">
          <FontAwesomeIcon icon={faPaw} size="2x" className="text-danger" />
          <p>Cruelty Free – No Animals Harmed</p>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;

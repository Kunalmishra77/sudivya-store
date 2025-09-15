import { useDispatch } from "react-redux";
import { addToCart } from "../features/cartSlice";
import { addToWishlist, removeFromWishlist } from "../features/wishlistSlice";
import { showNotification } from "../features/notificationSlice";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faShoppingCart,
  faHeart,
  faCheck,
  faBolt,
} from "@fortawesome/free-solid-svg-icons";

function ProductCard({ product }: { product: any }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [cartAdded, setCartAdded] = useState(false);
  const [wishlistAdded, setWishlistAdded] = useState(false);

  // Add to Cart
  const handleAddToCart = () => {
    dispatch(addToCart({ ...product, quantity: 1 }));
    dispatch(showNotification(product));
    setCartAdded(true);
    setTimeout(() => setCartAdded(false), 2000);
  };

  // Wishlist
  const handleWishlist = () => {
    if (wishlistAdded) {
      dispatch(removeFromWishlist(product.id));
      setWishlistAdded(false);
    } else {
      dispatch(addToWishlist(product));
      setWishlistAdded(true);
    }
  };

  // Order Now
  const handleOrderNow = () => {
    dispatch(addToCart({ ...product, quantity: 1 }));
    navigate("/checkout");
  };

  return (
    <div
      className="card h-100 border-0 product-card"
      style={{
        borderRadius: "16px",
        background: "linear-gradient(135deg, #ffffff, #f8f9fa)",
        boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
        overflow: "hidden",
        transition: "all 0.3s ease",
      }}
    >
      {/* Image Wrapper */}
      <div
        style={{ position: "relative", overflow: "hidden" }}
        className="product-image-wrapper"
      >
        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            className="card-img-top product-img"
            style={{
              height: "240px",
              objectFit: "cover",
              transition: "transform 0.4s ease",
            }}
          />
        </Link>

        {/* Wishlist Heart */}
        <button
          onClick={handleWishlist}
          style={{
            position: "absolute",
            top: "12px",
            right: "12px",
            border: "none",
            background: wishlistAdded ? "#e63946" : "rgba(255,255,255,0.9)",
            color: wishlistAdded ? "#fff" : "#333",
            borderRadius: "50%",
            width: "40px",
            height: "40px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            boxShadow: "0 3px 8px rgba(0,0,0,0.2)",
            transition: "all 0.3s ease",
          }}
        >
          <FontAwesomeIcon icon={faHeart} />
        </button>
      </div>

      {/* Content */}
      <div className="card-body text-center p-3">
        <Link
          to={`/product/${product.id}`}
          className="text-decoration-none"
          style={{ color: "#222" }}
        >
          <h6 className="fw-bold mb-1">{product.name}</h6>
        </Link>
        <p className="text-muted mb-3">₹{product.price}</p>

        {/* Buttons Row */}
        <div className="d-flex justify-content-between mb-3">
          {/* Add to Cart */}
          <button
            className="btn btn-sm flex-fill me-2"
            onClick={handleAddToCart}
            style={{
              background: cartAdded ? "#28a745" : "#ffcc00",
              color: cartAdded ? "#fff" : "#222",
              fontWeight: 500,
              borderRadius: "8px",
              transition: "all 0.3s ease",
            }}
          >
            <FontAwesomeIcon
              icon={cartAdded ? faCheck : faShoppingCart}
              className="me-1"
            />
            {cartAdded ? "Added" : "Cart"}
          </button>

          {/* Wishlist */}
          <button
            className={`btn btn-sm flex-fill ${
              wishlistAdded ? "btn-danger" : "btn-outline-secondary"
            }`}
            onClick={handleWishlist}
            style={{ borderRadius: "8px", fontWeight: 500 }}
          >
            <FontAwesomeIcon icon={faHeart} className="me-1" />
            {wishlistAdded ? "Saved" : "Wishlist"}
          </button>
        </div>

        {/* Order Now */}
        <button
          className="btn btn-sm w-100"
          onClick={handleOrderNow}
          style={{
            background: "linear-gradient(90deg, #ff416c, #ff4b2b)",
            color: "#fff",
            fontWeight: 600,
            borderRadius: "10px",
            boxShadow: "0 4px 12px rgba(255, 65, 108, 0.4)",
          }}
        >
          <FontAwesomeIcon icon={faBolt} className="me-1" />
          Order Now
        </button>
      </div>
    </div>
  );
}

export default ProductCard;

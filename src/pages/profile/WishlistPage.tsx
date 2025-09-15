// pages/profile/WishlistPage.tsx
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../app/store";
import {
  selectWishlist,
  removeFromWishlist,
  Product,
} from "../../features/wishlistSlice";
import { Link } from "react-router-dom";

const WishlistPage: React.FC = () => {
  // ✅ Use selector function (recommended)
  const wishlist: Product[] = useSelector((state: RootState) =>
    selectWishlist(state)
  );

  const dispatch = useDispatch();

  if (!wishlist || wishlist.length === 0) {
    return <div className="container pt-5 my-5">Your wishlist is empty.</div>;
  }

  return (
    <div className="container pt-5 my-5">
      <h3>My Wishlist</h3>
      <div className="row mt-4">
        {wishlist.map((product: Product) => (
          <div key={product.id} className="col-md-3 mb-3">
            <div className="card h-100 shadow-sm">
              <img
                src={product.image}
                className="card-img-top"
                alt={product.name}
                style={{ height: "150px", objectFit: "cover" }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{product.name}</h5>
                <p className="card-text">₹{product.price}</p>
                <div className="mt-auto d-flex gap-2">
                  <Link
                    to={`/product/${product.id}`}
                    className="btn btn-primary btn-sm flex-grow-1"
                  >
                    View
                  </Link>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => dispatch(removeFromWishlist(product.id))}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WishlistPage;

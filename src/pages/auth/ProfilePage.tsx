// pages/auth/ProfilePage.tsx
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../app/store";
import { logout } from "../../features/authSlice";
import { Link, useNavigate } from "react-router-dom";
import { Order } from "../../features/ordersSlice";
import { selectCartCount } from "../../features/cartSlice";
import { Product, selectWishlist } from "../../features/wishlistSlice";

const ProfilePage: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector((state: RootState) => state.auth.user);
  const orders = useSelector<RootState, Order[]>((state) => state.orders.items);
  const cartCount = useSelector(selectCartCount);
  const wishlist: Product[] = useSelector(selectWishlist);

  if (!user)
    return <div className="container my-5">Please login to view profile</div>;

  return (
    <div className="container pt-5 my-5">
      {/* Header: Avatar + Logout */}
      <div className="d-flex align-items-center justify-content-between mb-4 flex-wrap">
        <div className="d-flex align-items-center">
          <img
            src={user.avatar || "/images/default-avatar.png"}
            alt={user.name}
            className="rounded-circle me-3"
            style={{ width: "100px", height: "100px", objectFit: "cover" }}
          />
          <div>
            <h3 className="mb-1">{user.name}</h3>
            <p className="mb-0 text-muted">{user.email}</p>
            {user.premium && (
              <span className="badge bg-warning text-dark mt-1">
                Premium Member
              </span>
            )}
          </div>
        </div>

        {/* Logout button top */}
        <div className="mt-3 mt-lg-0">
          <button
            className="btn btn-outline-danger"
            onClick={() => dispatch(logout())}
          >
            Logout
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="row mb-5">
        <div className="col-md-4 mb-3">
          <div className="card shadow-sm p-3 text-center">
            <h5>Total Orders</h5>
            <h2>{orders.length}</h2>
          </div>
        </div>
        <div className="col-md-4 mb-3">
          <div className="card shadow-sm p-3 text-center">
            <h5>Premium Status</h5>
            <h2>{user.premium ? "Active" : "Inactive"}</h2>
          </div>
        </div>
        <div className="col-md-4 mb-3">
          <div className="card shadow-sm p-3 text-center">
            <h5>Cart Items</h5>
            <h2>{cartCount}</h2>
          </div>
        </div>
      </div>

      {/* Profile Actions (Buttons) */}
      <div className="row mb-5 g-3">
        {/* Edit Profile */}
        <div className="col-12 col-md-4">
          <button
            className="btn btn-primary w-100"
            onClick={() => navigate("/profile/edit")}
          >
            Edit Profile
          </button>
        </div>

        {/* Wishlist */}
        <div className="col-12 col-md-4">
          <button
            className="btn btn-secondary w-100"
            onClick={() => navigate("/profile/wishlist")}
          >
            Wishlist ({wishlist.length})
          </button>
        </div>

        {/* Change Password */}
        <div className="col-12 col-md-4">
          <button
            className="btn btn-outline-info w-100"
            onClick={() => navigate("/profile/change-password")}
          >
            Change Password
          </button>
        </div>

        {/* Payment Methods */}
        <div className="col-12 col-md-4">
          <button
            className="btn btn-outline-dark w-100"
            onClick={() => navigate("/profile/payment")}
          >
            Payment Methods
          </button>
        </div>

        {/* Get Premium */}
        {!user.premium && (
          <div className="col-12 col-md-4">
            <button
              className="btn btn-warning w-100 text-dark"
              onClick={() => navigate("/profile/premium")}
            >
              Get Premium
            </button>
          </div>
        )}
      </div>

      {/* Recent Orders */}
      <div className="mb-5">
        <h4 className="mb-3">Recent Orders</h4>
        {orders.length === 0 ? (
          <p className="text-muted">No recent orders</p>
        ) : (
          <div className="table-responsive shadow-sm rounded">
            <table className="table table-hover mb-0">
              <thead className="table-light">
                <tr>
                  <th>Order ID</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Total</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.slice(0, 5).map((order) => (
                  <tr key={order.id}>
                    <td>#{order.id}</td>
                    <td>{new Date(order.date).toLocaleDateString()}</td>
                    <td>{order.status}</td>
                    <td>₹{order.total}</td>
                    <td>
                      <Link
                        to={`/orders/${order.id}`}
                        className="btn btn-sm btn-outline-primary"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Premium Benefits */}
      {user.premium && (
        <div className="mb-5">
          <h4 className="mb-3">Premium Benefits</h4>
          <ul className="list-group">
            <li className="list-group-item">Exclusive Discounts</li>
            <li className="list-group-item">Priority Support</li>
            <li className="list-group-item">Early Access to New Products</li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default ProfilePage;

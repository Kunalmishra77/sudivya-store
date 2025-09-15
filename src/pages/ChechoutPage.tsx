import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../app/store";
import { clearCart } from "../features/cartSlice";
import { useState } from "react";

function CheckoutPage() {
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    phone: "",
    payment: "cod", // default Cash on Delivery
  });

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = () => {
    if (!formData.name || !formData.address || !formData.phone) {
      alert("Please fill all required fields.");
      return;
    }

    alert(`🎉 Order placed successfully!\nTotal: ₹${total}\nThank you, ${formData.name}.`);
    dispatch(clearCart());
  };

  return (
    <div className="container mt-5 py-5">
      <h2 className="mb-4 text-gold">Checkout</h2>

      <div className="row">
        {/* Billing Form */}
        <div className="col-md-7">
          <h4 className="mb-3">Billing Details</h4>
          <form>
            <div className="mb-3">
              <label className="form-label">Full Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="form-control"
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Phone Number *</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Shipping Address *</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="form-control"
                rows={3}
                required
              ></textarea>
            </div>

            <div className="mb-3">
              <label className="form-label">Payment Method</label>
              <select
                name="payment"
                value={formData.payment}
                onChange={handleChange}
                className="form-select"
              >
                <option value="cod">Cash on Delivery</option>
                <option value="card">Credit/Debit Card</option>
                <option value="upi">UPI</option>
              </select>
            </div>
          </form>
        </div>

        {/* Order Summary */}
        <div className="col-md-5">
          <h4 className="mb-3">Order Summary</h4>
          <div className="card shadow-sm border-0 p-3">
            {cartItems.length === 0 ? (
              <p>Your cart is empty.</p>
            ) : (
              <>
                <ul className="list-group list-group-flush mb-3">
                  {cartItems.map((item) => (
                    <li key={item.id} className="list-group-item d-flex justify-content-between align-items-center">
                      {item.name} (x{item.quantity})
                      <span>₹{item.price * item.quantity}</span>
                    </li>
                  ))}
                </ul>
                <h5 className="fw-bold">Total: ₹{total}</h5>
              </>
            )}

            <button
              className="btn btn-gold btn-lg w-100 mt-3"
              onClick={handlePlaceOrder}
              disabled={cartItems.length === 0}
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CheckoutPage;

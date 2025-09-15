import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../app/store";
import { removeFromCart, updateQuantity } from "../features/cartSlice";
import { Link } from "react-router-dom";

function CartPage() {
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const dispatch = useDispatch();

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="container mt-5 py-5">
      <h2 className="mb-4 text-gold">Your Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <div className="text-center">
          <h4 className="text-muted">Your cart is empty.</h4>
          <Link to="/shop" className="btn btn-gold mt-3">
            Go Shopping
          </Link>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table align-middle">
            <thead className="table-dark">
              <tr>
                <th>Product</th>
                <th className="text-center">Price</th>
                <th className="text-center">Quantity</th>
                <th className="text-center">Total</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="d-flex align-items-center">
                      <img
                        src={item.image}
                        alt={item.name}
                        style={{
                          width: "80px",
                          height: "80px",
                          objectFit: "cover",
                          marginRight: "10px",
                          borderRadius: "8px",
                        }}
                      />
                      <span>{item.name}</span>
                    </div>
                  </td>
                  <td className="text-center">₹{item.price}</td>
                  <td className="text-center">
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      className="form-control w-50 mx-auto text-center"
                      onChange={(e) =>
                        dispatch(
                          updateQuantity({
                            id: item.id,
                            quantity: Number(e.target.value),
                          })
                        )
                      }
                    />
                  </td>
                  <td className="text-center">₹{item.price * item.quantity}</td>
                  <td className="text-center">
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => dispatch(removeFromCart(item.id))}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Cart Total */}
          <div className="d-flex justify-content-between align-items-center mt-4">
            <h4 className="fw-bold">Total: ₹{total}</h4>
            <Link to="/checkout" className="btn btn-gold btn-lg">
              Proceed to Checkout
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartPage;

// src/components/CartNotification.tsx
import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  CartItem,
  removeFromCart,
  updateQuantity,
  selectCartItems,
  selectCartCount,
  selectCartTotal,
} from "../features/cartSlice";
import { RootState } from "../app/store";
import { hideNotification } from "../features/notificationSlice";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCartShopping,
  faPlus,
  faMinus,
  faTrash,
  faCheckCircle,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";

const CartNotification: React.FC = () => {
  const dispatch = useDispatch();

  // Typed selectors
  const items: CartItem[] = useSelector(selectCartItems);
  const totalItems: number = useSelector(selectCartCount);
  const subtotal: number = useSelector(selectCartTotal);

  const { visible }: { visible: boolean } = useSelector(
    (state: RootState) => state.notification
  );

  // ✅ Auto-close after 3 seconds
  useEffect(() => {
    if (visible) {
      const timer = setTimeout(() => {
        dispatch(hideNotification());
      }, 3000); // 3 sec

      return () => clearTimeout(timer); // cleanup
    }
  }, [visible, dispatch]);

  return (
    <div className={`cart-overlay ${visible ? "show" : ""}`}>
      <div className="cart-drawer">
        {/* Header */}
        <div className="cart-header d-flex justify-content-between align-items-center">
          <h5 className="mb-0">
            <FontAwesomeIcon
              icon={faCartShopping}
              className="me-2 text-warning"
            />
            Your Cart ({totalItems})
          </h5>
          <button
            className="btn btn-sm btn-outline-light"
            onClick={() => dispatch(hideNotification())}
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        {/* Cart Items */}
        <div className="cart-body">
          {items.length === 0 ? (
            <p className="text-center text-muted">Your cart is empty</p>
          ) : (
            items.map((item: CartItem) => (
              <div
                key={item.id}
                className="cart-item d-flex align-items-start mb-3"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-img"
                  style={{ width: "60px", height: "60px", objectFit: "cover" }}
                />
                <div className="flex-grow-1 ms-3">
                  <h6 className="mb-1">{item.name}</h6>
                  <div className="text-muted mb-2">₹{item.price}</div>

                  <div className="d-flex align-items-center">
                    <button
                      className="btn btn-sm btn-outline-light me-2"
                      onClick={() =>
                        dispatch(
                          updateQuantity({
                            id: item.id,
                            quantity: item.quantity - 1,
                          })
                        )
                      }
                    >
                      <FontAwesomeIcon icon={faMinus} />
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      className="btn btn-sm btn-outline-light ms-2"
                      onClick={() =>
                        dispatch(
                          updateQuantity({
                            id: item.id,
                            quantity: item.quantity + 1,
                          })
                        )
                      }
                    >
                      <FontAwesomeIcon icon={faPlus} />
                    </button>
                    <button
                      className="btn btn-sm btn-danger ms-3"
                      onClick={() => dispatch(removeFromCart(item.id))}
                    >
                      <FontAwesomeIcon icon={faTrash} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="cart-footer mt-3">
            <div className="d-flex justify-content-between fw-bold mb-2">
              <span>Subtotal:</span>
              <span>₹{subtotal}</span>
            </div>
            <Link to="/checkout" className="btn btn-warning w-100">
              <FontAwesomeIcon icon={faCheckCircle} className="me-2" />
              Proceed to Checkout
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartNotification;

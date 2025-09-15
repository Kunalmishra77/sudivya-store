// pages/profile/PremiumPage.tsx
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../app/store";
import { login } from "../../features/authSlice";

const PremiumPage: React.FC = () => {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);
  const [selectedPlan, setSelectedPlan] = useState<number | null>(null);
  const [message, setMessage] = useState("");

  if (!user) return <div className="container my-5">Please login first</div>;

  const plans = [
    { id: 1, name: "Monthly Plan", price: 499 },
    { id: 2, name: "Yearly Plan", price: 4999 },
  ];

  const handleSubscribe = () => {
    if (!selectedPlan) {
      setMessage("Please select a plan");
      return;
    }
    // Simulate premium subscription
    dispatch(login({ ...user, premium: true }));
    setMessage(`You are now a Premium Member! (${plans.find(p => p.id === selectedPlan)?.name})`);
  };

  return (
    <div className="container pt-5 my-5">
      <h3>Upgrade to Premium</h3>
      <div className="row mt-4">
        {plans.map(plan => (
          <div key={plan.id} className="col-md-4 mb-3">
            <div
              className={`card shadow-sm p-3 text-center ${selectedPlan === plan.id ? "border border-primary" : ""}`}
              style={{ cursor: "pointer" }}
              onClick={() => setSelectedPlan(plan.id)}
            >
              <h5>{plan.name}</h5>
              <p className="mb-0">₹{plan.price}</p>
            </div>
          </div>
        ))}
      </div>
      {message && <div className="alert alert-success mt-3">{message}</div>}
      <button className="btn btn-primary mt-3" onClick={handleSubscribe}>
        Subscribe
      </button>
    </div>
  );
};

export default PremiumPage;

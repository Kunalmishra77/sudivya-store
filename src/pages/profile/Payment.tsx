// pages/profile/PaymentPage.tsx
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../app/store";

interface Card {
  id: number;
  cardNumber: string;
  cardHolder: string;
  expiry: string;
}

const PaymentPage: React.FC = () => {
  const user = useSelector((state: RootState) => state.auth.user);
  const [cards, setCards] = useState<Card[]>([]);
  const [cardNumber, setCardNumber] = useState("");
  const [cardHolder, setCardHolder] = useState("");
  const [expiry, setExpiry] = useState("");
  const [error, setError] = useState("");

  if (!user) return <div className="container my-5">Please login to manage payments</div>;

  const handleAddCard = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!cardNumber || !cardHolder || !expiry) {
      setError("All fields are required.");
      return;
    }

    // Simple validation
    if (cardNumber.length !== 16 || !/^\d+$/.test(cardNumber)) {
      setError("Card number must be 16 digits.");
      return;
    }

    const newCard: Card = {
      id: Date.now(),
      cardNumber,
      cardHolder,
      expiry,
    };

    setCards([...cards, newCard]);
    setCardNumber("");
    setCardHolder("");
    setExpiry("");
  };

  const handleRemoveCard = (id: number) => {
    setCards(cards.filter((c) => c.id !== id));
  };

  return (
    <div className="container pt-5 my-5">
      <h3 className="mb-4">Payment Methods</h3>

      {/* Add Card Form */}
      <form
        className="shadow-sm p-4 rounded bg-white mb-5"
        onSubmit={handleAddCard}
      >
        {error && <div className="alert alert-danger">{error}</div>}
        <div className="mb-3">
          <label className="form-label">Card Number</label>
          <input
            type="text"
            className="form-control"
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
            placeholder="1234 5678 9012 3456"
            maxLength={16}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Card Holder Name</label>
          <input
            type="text"
            className="form-control"
            value={cardHolder}
            onChange={(e) => setCardHolder(e.target.value)}
            placeholder="John Doe"
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Expiry (MM/YY)</label>
          <input
            type="text"
            className="form-control"
            value={expiry}
            onChange={(e) => setExpiry(e.target.value)}
            placeholder="12/25"
            required
          />
        </div>
        <button type="submit" className="btn btn-maroon w-100">
          Add Card
        </button>
      </form>

      {/* Card List */}
      <h5>Your Cards</h5>
      {cards.length === 0 ? (
        <p className="text-muted">No cards added yet</p>
      ) : (
        <div className="row g-3">
          {cards.map((card) => (
            <div className="col-md-6" key={card.id}>
              <div className="card shadow-sm p-3">
                <h6 className="mb-1">
                  **** **** **** {card.cardNumber.slice(-4)}
                </h6>
                <p className="mb-1">{card.cardHolder}</p>
                <p className="mb-2">Expiry: {card.expiry}</p>
                <button
                  className="btn btn-outline-danger btn-sm"
                  onClick={() => handleRemoveCard(card.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PaymentPage;

import React from "react";

const ReturnsPolicy: React.FC = () => {
  return (
    <div className="policy-page container mt-5 py-5">
      <h1 className="text-blue mb-4">Returns & Refunds</h1>
      <p>
        Your satisfaction is our priority. Learn about our easy returns and refund process.
      </p>

      <ul className="list-group mt-4">
        <li className="list-group-item">
          <strong>30-Day Return:</strong> Return products within 30 days of delivery.
        </li>
        <li className="list-group-item">
          <strong>Refund:</strong> Refund processed within 5 business days of receiving return.
        </li>
        <li className="list-group-item">
          <strong>Condition:</strong> Items must be unused, in original packaging.
        </li>
      </ul>
    </div>
  );
};

export default ReturnsPolicy;

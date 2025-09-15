import React from "react";

const TermsConditions: React.FC = () => {
  return (
    <div className="policy-page container mt-5 py-5">
      <h1 className="text-purple mb-4">Terms & Conditions</h1>
      <p>
        Welcome to Sudivya Store. By using our website, you agree to the following terms:
      </p>

      <ol className="mt-4">
        <li>All products are subject to availability.</li>
        <li>Prices are subject to change without notice.</li>
        <li>We reserve the right to refuse orders that violate our policies.</li>
        <li>Any disputes are governed by Indian law.</li>
      </ol>
    </div>
  );
};

export default TermsConditions;

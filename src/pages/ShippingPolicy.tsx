import React from "react";

const ShippingPolicy: React.FC = () => {
  return (
    <div className="policy-page container mt-5 py-5">
      <h1 className="text-gold mb-4">Shipping Policy</h1>
      <p>
        At <strong>Sudivya Store</strong>, we ensure your products reach you safely
        and on time. Here's everything you need to know about our shipping process.
      </p>

      <div className="policy-cards row mt-4">
        <div className="col-md-4 mb-3">
          <div className="card shadow-sm border-0 p-3 h-100">
            <h5 className="text-gold">Fast Delivery</h5>
            <p>We process orders within 24 hours and ensure quick delivery across India.</p>
          </div>
        </div>
        <div className="col-md-4 mb-3">
          <div className="card shadow-sm border-0 p-3 h-100">
            <h5 className="text-gold">Safe Packaging</h5>
            <p>Every item is packed with care to prevent damage during transit.</p>
          </div>
        </div>
        <div className="col-md-4 mb-3">
          <div className="card shadow-sm border-0 p-3 h-100">
            <h5 className="text-gold">Track Orders</h5>
            <p>Get real-time tracking updates on your order from dispatch to delivery.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShippingPolicy;

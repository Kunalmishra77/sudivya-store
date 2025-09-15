import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLock, faUserShield, faDatabase } from "@fortawesome/free-solid-svg-icons";

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="policy-page container mt-5 py-5">
      <h1 className="text-green mb-4">Privacy Policy</h1>
      <p>
        We value your privacy. Here’s how we protect your personal information.
      </p>

      <div className="row mt-4">
        <div className="col-md-4 text-center mb-3">
          <FontAwesomeIcon icon={faLock} size="2x" className="text-green mb-2" />
          <h5>Secure Payments</h5>
          <p>All transactions are encrypted and secure.</p>
        </div>
        <div className="col-md-4 text-center mb-3">
          <FontAwesomeIcon icon={faUserShield} size="2x" className="text-green mb-2" />
          <h5>Data Privacy</h5>
          <p>We never share your personal details with third parties.</p>
        </div>
        <div className="col-md-4 text-center mb-3">
          <FontAwesomeIcon icon={faDatabase} size="2x" className="text-green mb-2" />
          <h5>Safe Storage</h5>
          <p>Your data is stored securely on our servers.</p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;

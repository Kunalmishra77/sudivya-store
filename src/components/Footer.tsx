import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer-sec text-white py-5 mt-auto bg-maroon">
      <div className="container">
        <div className="row">
          {/* About */}
          <div className="col-md-4 mb-4">
            <h5 className="text-gold fw-bold mb-3">About Sudivya</h5>
            <p className="text-light">
              Sudivya Store brings premium quality products with trust and
              elegance. Handpicked collections to enhance your shopping
              experience.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-2 mb-4">
            <h5 className="text-gold fw-bold mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li>
                <Link to="/" className="footer-link">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/shop" className="footer-link">
                  Shop
                </Link>
              </li>
              <li>
                <Link to="/about" className="footer-link">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="footer-link">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service / Policies */}
          <div className="col-md-3 mb-4">
            <h5 className="text-gold fw-bold mb-3">Customer Service</h5>
            <ul className="list-unstyled">
              <li>
                <Link to="/shipping-policy" className="footer-link">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link to="/returns-policy" className="footer-link">
                  Returns & Refunds
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="footer-link">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-conditions" className="footer-link">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="col-md-3 mb-4">
            <h5 className="text-gold fw-bold mb-3">Follow Us</h5>
            <div className="d-flex gap-3">
              <a href="#" className="footer-icon">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#" className="footer-icon">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="#" className="footer-icon">
                <i className="bi bi-twitter"></i>
              </a>
              <a href="#" className="footer-icon">
                <i className="bi bi-youtube"></i>
              </a>
            </div>
          </div>
        </div>

        <hr className="border-secondary" />

        {/* Bottom Text */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mt-3">
          <p className="mb-0 text-light small">
            &copy; {new Date().getFullYear()} Sudivya Store. All Rights
            Reserved.
          </p>
          <p className="mb-0 text-light small mt-2 mt-md-0">
            Sudivya Store brings premium quality products with trust and
            elegance. Handpicked collections to enhance your shopping
            experience.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

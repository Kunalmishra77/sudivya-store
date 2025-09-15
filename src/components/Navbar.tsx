// src/components/Navbar.tsx
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "../app/store";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faShoppingCart,
  faUser,
  faSearch,
  faBars,
} from "@fortawesome/free-solid-svg-icons";
import { useState, useEffect, useRef } from "react";

interface SearchBarProps {
  placeholder?: string;
  onSearch?: (query: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = "Search products...",
  onSearch,
}) => {
  const products = useSelector((state: RootState) => state.products.items);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!query.trim()) return setResults([]);
    const filtered = products.filter((p: any) =>
      p.name.toLowerCase().includes(query.toLowerCase())
    );
    setResults(filtered.slice(0, 8));
  }, [query, products]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch && onSearch(query);
    setShowDropdown(false);
  };

  return (
    <div className="position-relative w-100" ref={wrapperRef}>
      <form className="d-flex w-100" onSubmit={handleSubmit}>
        <input
          type="text"
          className="form-control me-2"
          placeholder={placeholder}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setShowDropdown(true);
          }}
          onFocus={() => query && setShowDropdown(true)}
        />
        <button type="submit" className="btn btn-outline-light">
          <FontAwesomeIcon icon={faSearch} />
        </button>
      </form>

      {showDropdown && results.length > 0 && (
        <ul
          className="list-group position-absolute w-100 mt-1 shadow-lg rounded overflow-auto"
          style={{ zIndex: 2000, maxHeight: "300px", backgroundColor: "#fff" }}
        >
          {results.map((product) => (
            <li
              key={product.id}
              className="list-group-item d-flex align-items-center gap-2"
              style={{ cursor: "pointer" }}
            >
              <img
                src={product.image}
                alt={product.name}
                style={{
                  width: "50px",
                  height: "50px",
                  objectFit: "cover",
                  borderRadius: "4px",
                }}
              />
              <div className="flex-grow-1">
                <Link
                  to={`/product/${product.id}`}
                  className="text-decoration-none text-dark fw-semibold"
                  onClick={() => setShowDropdown(false)}
                >
                  {product.name}
                </Link>
                <div className="text-muted">₹{product.price}</div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

function Navbar() {
  const { isAuthenticated, user } = useSelector(
    (state: RootState) => state.auth
  );
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 992);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    const handleResize = () => setIsMobile(window.innerWidth < 992);

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const isHome = location.pathname === "/";

  // Navbar background logic
  const navbarBgClass = isMobile
    ? "bg-maroon"
    : isHome
    ? scrolled
      ? "bg-maroon shadow-sm"
      : "bg-transparent"
    : "bg-maroon shadow-sm";

  const textClass = "text-white";
  const logoFilter =
    !isMobile && isHome && !scrolled ? "brightness(0) invert(1)" : "none";

  const handleSearch = (query: string) =>
    navigate(`/shop?search=${encodeURIComponent(query)}`);

  return (
    <nav
      className={`navbar navbar-expand-lg fixed-top ${navbarBgClass}`}
      style={{
        transition: "0.3s",
        zIndex: 1050,
      }}
    >
      <div className="container-fluid">
        {/* Logo */}
        <Link className="navbar-brand me-2" to="/">
          <img
            src="/images/logo.png"
            alt="Logo"
            height="40"
            style={{ filter: logoFilter, transition: "0.3s" }}
          />
        </Link>

        {/* Toggler */}
        <button
          className="navbar-toggler border-0 text-white"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarCollapse"
          aria-controls="navbarCollapse"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <FontAwesomeIcon icon={faBars} size="lg" />
        </button>

        {/* Mobile Search (sirf home par) */}
        {isHome && (
          <div className="d-lg-none w-100 mt-2 px-2">
            <SearchBar onSearch={handleSearch} />
          </div>
        )}

        {/* Collapsible Menu */}
        <div className="collapse navbar-collapse" id="navbarCollapse">
          {/* Desktop Search (sirf home par) */}
          {isHome && (
            <div
              className="d-none d-lg-flex flex-grow-1 justify-content-center mx-3"
              style={{ maxWidth: "1000px" }}
            >
              <SearchBar onSearch={handleSearch} />
            </div>
          )}

          {/* Right Menu */}
          <ul className="navbar-nav ms-auto d-flex align-items-center gap-2">
            <li className="nav-item">
              <Link className={`nav-link ${textClass}`} to="/">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${textClass}`} to="/about">
                About
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${textClass}`} to="/shop">
                Shop
              </Link>
            </li>
            <li className="nav-item position-relative">
              <Link className={`nav-link ${textClass}`} to="/cart">
                <FontAwesomeIcon icon={faShoppingCart} className="me-1" /> Cart
                {cartCount > 0 && (
                  <span className="cart-badge">{cartCount}</span>
                )}
              </Link>
            </li>
            {isAuthenticated ? (
              <li className="nav-item">
                <Link className={`btn ${textClass}`} to="/profile">
                  <FontAwesomeIcon icon={faUser} className="me-1" />{" "}
                  {user?.name}
                </Link>
              </li>
            ) : (
              <li className="nav-item">
                <Link className={`btn ${textClass}`} to="/login">
                  <FontAwesomeIcon icon={faUser} className="me-1" /> Login
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

import React, { useState, useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass, faCartPlus } from "@fortawesome/free-solid-svg-icons";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../app/store";
import { addToCart } from "../features/cartSlice";
import { Link } from "react-router-dom";

interface SearchBarProps {
  placeholder?: string;
  onSearch?: (query: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = "Search products...",
  onSearch,
}) => {
  const dispatch = useDispatch();
  const products = useSelector((state: RootState) => state.products.items);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (query.trim() === "") {
      setResults([]);
      return;
    }

    const filtered = products.filter((p: any) =>
      p.name.toLowerCase().includes(query.toLowerCase())
    );
    setResults(filtered.slice(0, 8)); // Max 8 results
  }, [query, products]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleAddToCart = (product: any) => {
    dispatch(addToCart({ ...product, quantity: 1 }));
    setQuery("");
    setResults([]);
    setShowDropdown(false);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch) onSearch(query);
  };

  return (
    <div className="position-relative" ref={wrapperRef}>
      <form className="d-flex" onSubmit={handleSearchSubmit}>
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
        <button type="submit" className="btn btn-outline-primary">
          <FontAwesomeIcon icon={faMagnifyingGlass} />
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
              className="list-group-item d-flex align-items-center gap-2 hover-shadow"
              style={{ transition: "all 0.2s", cursor: "pointer" }}
            >
              <img
                src={product.image}
                alt={product.name}
                style={{ width: "50px", height: "50px", objectFit: "cover", borderRadius: "4px" }}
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
              <button
                className="btn btn-sm btn-outline-success"
                onClick={() => handleAddToCart(product)}
              >
                <FontAwesomeIcon icon={faCartPlus} />
              </button>
            </li>
          ))}
        </ul>
      )}

      <style>
        {`
          .hover-shadow:hover {
            background-color: #f8f9fa;
            box-shadow: 0 2px 8px rgba(0,0,0,0.15);
          }
        `}
      </style>
    </div>
  );
};

export default SearchBar;

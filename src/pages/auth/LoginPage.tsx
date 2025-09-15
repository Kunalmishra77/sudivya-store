// src/pages/auth/LoginPage.tsx
import { useDispatch } from "react-redux";
import { login } from "../../features/authSlice";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faLock } from "@fortawesome/free-solid-svg-icons";

function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  // Redirect after login
  const from = location.state?.from?.pathname || "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    const fakeUser = {
      id: Date.now(),
      name: "Guest User",
      email,
    };

    dispatch(login(fakeUser));
    navigate(from, { replace: true });
  };

  return (
    <div className="container mt-5 py-5">
      <div className="card shadow-lg border-0 mx-auto" style={{ maxWidth: "420px", borderRadius: "15px" }}>
        <div className="card-body p-4">
          <h3 className="text-center mb-4 fw-bold text-maroon">Welcome Back</h3>
          <form onSubmit={handleLogin}>
            <div className="mb-3 input-group">
              <span className="input-group-text bg-light">
                <FontAwesomeIcon icon={faEnvelope} />
              </span>
              <input
                type="email"
                className="form-control"
                placeholder="Email Address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="mb-3 input-group">
              <span className="input-group-text bg-light">
                <FontAwesomeIcon icon={faLock} />
              </span>
              <input
                type="password"
                className="form-control"
                placeholder="Password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-maroon w-100 fw-semibold">
              Login
            </button>
          </form>

          <p className="text-center mt-3 mb-0">
            Don’t have an account?{" "}
            <Link to="/register" className="fw-bold text-success">Register</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;

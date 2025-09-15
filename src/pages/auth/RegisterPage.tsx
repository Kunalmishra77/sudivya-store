import { useDispatch } from "react-redux";
import { register } from "../../features/authSlice";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faEnvelope, faLock } from "@fortawesome/free-solid-svg-icons";

function RegisterPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/profile";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();

    const newUser = {
      id: Date.now(),
      name,
      email,
    };

    dispatch(register(newUser));
    navigate(from, { replace: true });
  };

  return (
    <div className="container mt-5 py-5">
      <div className="card shadow-lg border-0 mx-auto" style={{ maxWidth: "420px", borderRadius: "15px" }}>
        <div className="card-body p-4">
          <h3 className="text-center mb-4 fw-bold text-maroon">
            Create Your Account
          </h3>
          <form onSubmit={handleRegister}>
            <div className="mb-3 input-group">
              <span className="input-group-text bg-light">
                <FontAwesomeIcon icon={faUser} />
              </span>
              <input
                type="text"
                className="form-control"
                placeholder="Full Name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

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

            <button type="submit" className="btn btn-success w-100 fw-semibold">
              Sign Up
            </button>
          </form>

          <p className="text-center mt-3 mb-0">
            Already have an account?{" "}
            <Link to="/login" className="fw-bold text-maroon">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;

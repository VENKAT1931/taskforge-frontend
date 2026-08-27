import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "./Register.css";

function Register() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const register = async () => {

    // Check empty fields
    if (!email || !password || !confirmPassword) {
      alert("Please fill all fields");
      return;
    }

    // Check password match
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {

      setLoading(true);

      const response = await api.post("/users", {
        email,
        password
      });

      console.log("Registration Response:", response.data);

      alert("Registration successful! Please login.");

      navigate("/");

    } catch (error) {

      console.error("Registration Error:", error);

      if (error.response) {
        alert(
          error.response.data.message ||
          "Registration failed"
        );
      } else {
        alert("Unable to connect to the server");
      }

    } finally {

      setLoading(false);

    }
  };

  return (

    <div className="register-page">

      <div className="register-card">

        <div className="register-logo">
          ⚡
        </div>

        <h1>TaskForge</h1>

        <p className="register-subtitle">
          Create your account
        </p>

        <div className="register-form">

          {/* EMAIL */}

          <label>Email</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />


          {/* PASSWORD */}

          <label>Password</label>

          <div className="register-password-wrapper">

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="button"
              className="register-show-password"
              onClick={() =>
                setShowPassword(!showPassword)
              }
            >
              {showPassword ? "🙈" : "👁️"}
            </button>

          </div>


          {/* CONFIRM PASSWORD */}

          <label>Confirm Password</label>

          <div className="register-password-wrapper">

            <input
              type={
                showConfirmPassword
                  ? "text"
                  : "password"
              }
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) =>
                setConfirmPassword(e.target.value)
              }
            />

            <button
              type="button"
              className="register-show-password"
              onClick={() =>
                setShowConfirmPassword(
                  !showConfirmPassword
                )
              }
            >
              {showConfirmPassword ? "🙈" : "👁️"}
            </button>

          </div>


          {/* REGISTER BUTTON */}

          <button
            className="register-button"
            onClick={register}
            disabled={loading}
          >
            {loading
              ? "Creating Account..."
              : "Create Account"}
          </button>


          {/* LOGIN LINK */}

          <p className="login-text">

            Already have an account?{" "}

            <span onClick={() => navigate("/")}>
              Login
            </span>

          </p>

        </div>

      </div>

    </div>

  );
}

export default Register;
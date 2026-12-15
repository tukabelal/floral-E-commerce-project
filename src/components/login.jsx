import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faLock, faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import { useAuth } from "../context/authContext";
import { errorMessage, isDemoMode } from "../api/client";
import "./login.css";

function Login() {
  const navigate = useNavigate();
  const { login, signup, isSigningIn } = useAuth();
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignup, setIsSignup] = useState(false);
  const [error, setError] = useState("");

  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      if (isSignup) await signup({ name, email, password });
      else await login({ email, password });
      navigate("/");
    } catch (problem) {
      setError(errorMessage(problem, "Login failed. Please check your credentials."));
    }
  };

  return (
    <div className="login">
      <h1>{isSignup ? "Sign Up" : "Log In"}</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {isDemoMode && (
        <p style={{ color: "#3f4e18", maxWidth: "28rem", textAlign: "center" }}>
          This is the demo build without the API running: any email and a password of 8 or more
          characters will sign you in.
        </p>
      )}
      <form onSubmit={handleSubmit}>
        {isSignup && (
          <>
            <input
              type="text"
              placeholder="Name"
              className="email"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
            <FontAwesomeIcon icon={faUser} size="s" style={{ color: "#3f4e18" }} className="user" />
            <br />
            <br />
          </>
        )}
        <input
          type="email"
          placeholder="Email"
          className="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <FontAwesomeIcon icon={faUser} size="s" style={{ color: "#3f4e18" }} className="user" />
        <br />
        <br />
        <div className="password-container">
          <input
            type={passwordVisible ? "text" : "password"}
            placeholder="Password"
            className="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <FontAwesomeIcon icon={faLock} size="s" style={{ color: "#3f4e18" }} className="lock" />
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className={`toggle-password ${passwordVisible ? "active" : ""}`}
          >
            <FontAwesomeIcon
              icon={passwordVisible ? faEyeSlash : faEye}
              size="s"
              style={{ color: "#3f4e18" }}
            />
          </button>
        </div>
        <br />
        <button className="logbut" type="submit" disabled={isSigningIn}>
          {isSigningIn ? "One moment..." : isSignup ? "Sign Up" : "Log In"}
        </button>
      </form>
      <br />
      <button
        className="toggle-signup"
        onClick={() => {
          setIsSignup(!isSignup);
          setError("");
        }}
      >
        {isSignup ? "Already have an account? Log In" : "Don't have an account? Sign Up"}
      </button>
    </div>
  );
}

export default Login;

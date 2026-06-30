import {
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
} from "firebase/auth";
import React, { useRef, useState } from "react";
import { Link } from "react-router";
import { auth } from "../../firebase/firebase.init";
import { FaEye, FaEyeSlash } from "react-icons/fa6";
import "./Login.css";

const Login = () => {
  const [error, setError] = useState("");
  const emailRef = useRef();
  const [success, setSuccess] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    console.log(email, password);

    setError("");
    setSuccess("");

    signInWithEmailAndPassword(auth, email, password)
      .then((result) => {
        console.log(result.user);
        if (!result.user.emailVerified) {
          alert("Please Verify your Email Address");
          return;
        }
        setSuccess("Login Successfully");
      })
      .catch((error) => {
        console.log(error.message);
        setError(error.message);
      });
  };

  const handleForgetPassword = () => {
    const email = emailRef.current.value;
    console.log("forget Password button clicked", email);

    sendPasswordResetEmail(auth, email)
      .then(() => {
        alert("please Check Your Email");
      })
      .catch();
  };

  const handleTogglePasswordShow = (event) => {
    event.preventDefault();
    setShowPassword(!showPassword);
  };

  return (
    <div className="hero login-page">
      <div className="hero-content login-container">
        <div className="login-info">
          <h1>Welcome Back!</h1>
          <p>
            Sign in to continue using your account. Secure authentication
            powered by Firebase.
          </p>
        </div>

        <div className="card login-card">
          <div className="card-body">
            <h2 className="text-3xl font-bold text-center mb-5">Login</h2>

            <form onSubmit={handleLogin}>
              <fieldset className="fieldset">
                <label className="label">Email</label>
                <input
                  type="email"
                  name="email"
                  className="login-input"
                  ref={emailRef}
                  placeholder="Email"
                />
                <label className="label">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    className="login-input"
                    placeholder="Password"
                  />

                  <button
                    type="button"
                    onClick={handleTogglePasswordShow}
                    className="password-btn"
                  >
                    {showPassword ? <FaEyeSlash></FaEyeSlash> : <FaEye></FaEye>}
                  </button>
                </div>

                <div className="text-right mt-3">
                  <button
                    type="button"
                    onClick={handleForgetPassword}
                    className="forgot-btn"
                  >
                    Forgot Password?
                  </button>
                </div>

                <button className="login-btn">Login</button>
              </fieldset>
            </form>
            {success && <p className="success-message">{success}</p>}
            {error && <p className="error-message">{error}</p>}

            <p className="bottom-text">
              New to Our Website ? Please <Link to="/register">Register</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

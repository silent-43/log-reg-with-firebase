import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile } from "firebase/auth";
import React, { useState } from "react";
import { auth } from "../../firebase/firebase.init";
import { FaEye } from "react-icons/fa6";
import { FaEyeSlash } from "react-icons/fa";
import { Link } from "react-router";
import './Register.css';

const Register = () => {
  const [success, setSucces] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");

  const hadnleRegister = (event) => {
    event.preventDefault();
    const email = event.target.email.value;
    const password = event.target.password.value;
    const terms = event.target.terms.checked;
    const name = event.target.name.value;
    const photo = event.target.photo.value;
    console.log("Register Button Clicked",name, photo, email, password, terms);

    const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{6,}$/;
    if (password.length < 6 || !passwordRegex.test(password)) {
      alert(
        "Password must be at least 6 characters long and contain at least one uppercase letter, one lowercase letter, and one number.",
      );
      return;
    }

    //reset status : error or success
    setError("");
    setSucces(false);

    if (!terms) {
      setError("Please Accept Our Terms & Conditions");
      return;
    }

    createUserWithEmailAndPassword(auth, email, password)
      .then((result) => {
        console.log("after creation a new user", result.user);
        setSucces(true);
        event.target.reset();


        //update user profile
        const profile = {
          displayName : name,
          photoURL : photo
        }
        updateProfile(result.user, profile)
        .then(()=>{})
        .catch()

        //send verification email
        sendEmailVerification(result.user)
        .then(()=> {
          alert("Please Login to your Email & Verify")
        })
      })
      .catch((error) => {
        console.log("Error Happend : ", error.message);
        setError(error.message);
      });
  };

  const handleTogglePasswordShow = (event) => {
    event.preventDefault();
    setShowPassword(!showPassword);
  };

  return (
    <div className="hero register-page">
      <div className="hero-content register-container">
        <div className="register-info">
          <h1 className="text-5xl font-bold">Register now!</h1>
        </div>
        <div className="card register-card">
          <div className="card-body">
            <form onSubmit={hadnleRegister}>
              <fieldset className="fieldset">

                {/* User Name */}
                    <label className="label">Name</label>
                <input
                  type="text"
                  name="name"
                  className="input register-input"
                  placeholder="Your Name"
                />

                {/* User Photo URL */}
                    <label className="label">Photo URL</label>
                <input
                  type="text"
                  name="photo"
                  className="input register-input"
                  placeholder="Photo URL"
                />

                {/* User Email */}
                <label className="label">Email</label>
                <input
                  type="email"
                  name="email"
                  className="input register-input"
                  placeholder="Email"
                />

                {/* User Password */}
                <label className="label">Password</label>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    className="input register-input"
                    placeholder="Password"
                    name="password"
                    
                  />
                  <button
                  type="button"
                    onClick={handleTogglePasswordShow}
                    className="password-btn"
                  >
                    {showPassword ? <FaEyeSlash></FaEyeSlash> : <FaEye></FaEye>}
                  </button>
                </div>

                <div>
                  <label className="label">
                    <input type="checkbox" name="terms" className="checkbox" />
                    Accept Our Terms & Conditions
                  </label>
                </div>
                
                <button className="btn btn-neutral mt-4 register-btn">Register</button>
              </fieldset>
              {success && (
                <p className="text-green-600 success-message">Account Created Successfully</p>
              )}
              {error && <p className="text-red-600 error-message">{error}</p>}
            </form>

            <p className="bottom-text">
              Already Have an Account ? Please{" "}
              <Link className="text-blue-700 underline" to="/login">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;

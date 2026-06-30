import React from "react";
import { Link } from "react-router";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-800 flex items-center justify-center px-6">
      <div className="max-w-6xl w-full grid lg:grid-cols-2 gap-12 items-center">

        {/* Left Side */}
        <div className="text-white">
          <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight">
            Firebase Authentication
          </h1>

          <p className="mt-6 text-lg text-slate-300 leading-8">
            Build secure authentication using Firebase. Register a new account,
            verify your email, login securely, and reset your password with a
            modern and responsive interface.
          </p>

          <div className="mt-8 flex gap-4">
            <Link
              to="/register"
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-xl text-white font-semibold transition"
            >
              Get Started
            </Link>

            <Link
              to="/login"
              className="px-6 py-3 border border-white rounded-xl hover:bg-white hover:text-slate-900 transition"
            >
              Login
            </Link>
          </div>
        </div>

        {/* Right Side */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 text-center">

          <h2 className="text-3xl font-bold text-gray-800">
            Welcome 👋
          </h2>

          <p className="mt-4 text-gray-600">
            This project demonstrates Firebase Email & Password Authentication
            with Email Verification and Password Reset.
          </p>

          <div className="grid grid-cols-2 gap-5 mt-8">

            <div className="bg-indigo-50 rounded-xl p-5">
              <h3 className="text-4xl">🔐</h3>
              <p className="mt-2 font-semibold">
                Secure Login
              </p>
            </div>

            <div className="bg-indigo-50 rounded-xl p-5">
              <h3 className="text-4xl">📧</h3>
              <p className="mt-2 font-semibold">
                Email Verification
              </p>
            </div>

            <div className="bg-indigo-50 rounded-xl p-5">
              <h3 className="text-4xl">🔄</h3>
              <p className="mt-2 font-semibold">
                Password Reset
              </p>
            </div>

            <div className="bg-indigo-50 rounded-xl p-5">
              <h3 className="text-4xl">⚡</h3>
              <p className="mt-2 font-semibold">
                Firebase Auth
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default Home;
import React from "react";
import { NavLink } from "react-router";

const NavBar = () => {
  const links = (
    <>
      <li>
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? "text-indigo-600 font-semibold"
              : "hover:text-indigo-600 transition"
          }
        >
          Home
        </NavLink>
      </li>

      <li>
        <NavLink
          to="/login"
          className={({ isActive }) =>
            isActive
              ? "text-indigo-600 font-semibold"
              : "hover:text-indigo-600 transition"
          }
        >
          Login
        </NavLink>
      </li>

      <li>
        <NavLink
          to="/register"
          className={({ isActive }) =>
            isActive
              ? "text-indigo-600 font-semibold"
              : "hover:text-indigo-600 transition"
          }
        >
          Register
        </NavLink>
      </li>
    </>
  );

  return (
    <div className="navbar bg-white/90 backdrop-blur-md shadow-md px-5 lg:px-12 sticky top-0 z-50">

      {/* Logo */}
      <div className="navbar-start">

        <div className="dropdown">

          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost lg:hidden"
          >
            ☰
          </div>

          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 w-52 rounded-xl bg-white shadow-lg p-2 z-50"
          >
            {links}
          </ul>

        </div>

        <NavLink
          to="/"
          className="text-3xl font-extrabold text-indigo-600"
        >
          Firebase<span className="text-gray-800">Auth</span>
        </NavLink>

      </div>

      {/* Desktop Menu */}

      <div className="navbar-center hidden lg:flex">

        <ul className="menu menu-horizontal gap-6 text-lg font-medium">
          {links}
        </ul>

      </div>

      {/* Right Side */}

      <div className="navbar-end">

        <NavLink
          to="/register"
          className="btn bg-indigo-600 hover:bg-indigo-700 text-white border-none rounded-xl px-6"
        >
          Get Started
        </NavLink>

      </div>

    </div>
  );
};

export default NavBar;
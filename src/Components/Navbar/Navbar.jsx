import React from "react";
import logoImg from "../../assets/logo.png";
import { FaGithub } from "react-icons/fa6";
import { Link, NavLink } from "react-router";
const Navbar = () => {
  const links = (
    <>
      <li className="m-2">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? "text-[#632EE3] border-b-2 border-[#632EE3] pb-1"
              : "text-black border-b-0"
          }
        >
          Home
        </NavLink>
      </li>
      <li className="m-2">
        <NavLink
          to="/apps"
          className={({ isActive }) =>
            isActive
              ? "text-[#632EE3] border-b-2 border-[#632EE3] pb-1"
              : "text-black border-b-0"
          }
        >
          Apps
        </NavLink>
      </li>
      <li className="m-2">
        <NavLink
          to="/Installation"
          className={({ isActive }) =>
            isActive
              ? "text-[#632EE3] border-b-2 border-[#632EE3] pb-1"
              : "text-black border-b-0"
          }
        >
          Installation
        </NavLink>
      </li>
    </>
  );
  const handleClick = () => {
    window.location.href = "https://github.com/sucharita4867";
  };
  return (
    <div className="navbar w-[85%] mx-auto ">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <div className="flex  items-center gap-2 btn bg-white border-none">
          <img className="md:w-[60%] w-[20%] h-[70%]" src={logoImg} alt="" />
          <Link to="/" className="text-xl">
            HERO.IO
          </Link>
        </div>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>
      <div className="navbar-end">
        <div
          onClick={handleClick}
          className="bg-linear-to-t from-[#9F62F2] to-[#632EE3] flex p-3 justify-center items-center gap-2 text-white rounded-sm"
        >
          <FaGithub />
          <NavLink>Contribute</NavLink>
        </div>
      </div>
    </div>
  );
};

export default Navbar;

import React from "react";
import errorImg from "../../assets/error-404.png";
import { NavLink } from "react-router";
const ErrorPage = () => {
  return (
    <div className=" p-4">
      <figure className="flex justify-center">
        <img src={errorImg} alt="" />
      </figure>
      <h1 className="text-center text-2xl font-bold mb-3 mt-3">
        Oops! Page not found
      </h1>
      <p className="text-center text-gray-500">
        The page you are looking for is not available.
      </p>
      <div className=" flex p-3 justify-center items-center gap-2 text-white ">
        <NavLink
          to="/apps"
          className="rounded-sm  px-4 py-2 bg-linear-to-t from-[#9F62F2] to-[#632EE3]"
        >
          Go Back!
        </NavLink>
      </div>
    </div>
  );
};

export default ErrorPage;

import React from "react";
import { NavLink } from "react-router";
import appErrorImg from "../../assets/App-Error.png";

const AppError = () => {
  return (
    <div className="text-center  p-4">
      <figure className="flex justify-center ">
        <img className=" md:w-[10%]" src={appErrorImg} alt="" />
      </figure>
      <h1 className="text-3xl font-bold mb-4">OPPS!! APP NOT FOUND</h1>
      <p className="mb-4">
        The app you are looking for does not exist or the ID is incorrect.
      </p>
      <div className=" flex p-3 justify-center items-center gap-2 text-white ">
        <NavLink
          to="/"
          className="rounded-sm  px-4 py-2 bg-linear-to-t from-[#9F62F2] to-[#632EE3]"
        >
          Back to Home
        </NavLink>
      </div>
    </div>
  );
};

export default AppError;

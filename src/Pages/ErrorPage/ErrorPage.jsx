import React from "react";
import errorImg from "../../assets/error-404.png";
const ErrorPage = () => {
  return (
    <div className="border *:">
      <figure className="flex justify-center">
        <img src={errorImg} alt="" />
      </figure>
      <h1 className="text-center text-2xl font-bold mb-4">
        Oops! Page not found
      </h1>
      <p className="text-center">
        The page you are looking for is not available.
      </p>
    </div>
  );
};

export default ErrorPage;

import React from "react";
import playStoreImg from "../../assets/playStore.png";
import appStoreImg from "../../assets/appStore.png";
import heroImg from "../../assets/hero.png";
const Banner = () => {
  const playStoreClick = () => {
    window.location.href = "https://play.google.com/store/apps?hl=en";
  };
  const appStoreClick = () => {
    window.localStorage.href =
      "https://apps.apple.com/bj/developer/apple/id284417353?mt=12";
  };
  return (
    <div className=" text-center">
      <div className="pt-10 md:px-10 px-5 bg-[#d2d2d25e]">
        <h1 className="md:text-7xl text-5xl font-semibold md:w-[55%] mx-auto">
          We Build <span className="font-bold text-[#9F62F2]">Productive</span>{" "}
          Apps
        </h1>
        <p className=" text-gray-600 mt-5 md:w-[80%] mx-auto">
          At HERO.IO, we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting. Our goal is to turn your ideas
          into digital experiences that truly make an impact.
        </p>
        <div className="mt-4 flex items-center justify-center">
          <div
            onClick={playStoreClick}
            className="btn md:mr-4 p-3 md:p-6 mr-2  rounded-sm"
          >
            <img src={playStoreImg} alt="" />
            <button>Google Play</button>
          </div>
          <div onClick={appStoreClick} className="btn p-3 md:p-6 rounded-sm">
            <img src={appStoreImg} alt="" />
            <button className="">App Store (incomplete)</button>
          </div>
        </div>
        <div className="flex justify-center mt-4">
          <img className="" src={heroImg} alt="" />
        </div>
      </div>
      <div className="md:p-10 p-5 bg-linear-to-t from-[#9F62F2] to-[#632EE3] text-white">
        <h1 className="text-5xl font-medium ">
          Trusted by Millions, Built for You
        </h1>
        <div className=" md:flex  space-y-4 justify-around mt-6">
          <div>
            <p>Total Downloads</p>
            <p className="text-5xl font-bold my-2">29.6M</p>
            <p>21% more than last month</p>
          </div>
          <div>
            <p>Total Reviews</p>
            <p className="text-5xl font-bold my-2">906K</p>
            <p>46% more than last month</p>
          </div>
          <div>
            <p>Active Apps</p>
            <p className="text-5xl font-bold my-2">132+</p>
            <p>31 more will Launch</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;

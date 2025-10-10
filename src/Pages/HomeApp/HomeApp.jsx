import React, { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa";
import { FaGithub } from "react-icons/fa6";
import { LuDownload } from "react-icons/lu";
import { NavLink } from "react-router";
import Loding from "../Loding/Loding";
const HomeApp = ({ data }) => {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (data && data.length > 0) {
      setLoading(false);
    }
  }, [data]);

  if (loading) {
    return <Loding />;
  }
  return (
    <div className="py-10 bg-[#d2d2d25e] ">
      <h1 className="text-5xl font-semibold text-center">Trending Apps</h1>
      <p className="text-center mt-4 text-gray-600 p-2">
        Explore All Trending Apps on the Market developed by us
      </p>
      <div className="text-center grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-5 p-2  w-[85%] mx-auto mt-6 justify-center">
        {data.map((singleData) => (
          <div
            key={singleData.title}
            className="card w-68 p-4 shadow-xl/30 bg-white  hover:scale-105 transition ease-out"
          >
            <figure className=" h-[80%] rounded-xl">
              <img className=" h-full w-fit" src={singleData.image} />
            </figure>
            <div className="mt-2">
              <h2 className="text-xl font-semibold text-start">
                {singleData.title}
              </h2>
              <div className=" flex justify-between items-center">
                <div className="p-2 bg-[#F1F5E8] rounded-md mt-2">
                  <button className="text-[#00D390] flex items-center gap-2 ">
                    <LuDownload />
                    {singleData.downloads}
                  </button>
                </div>
                <div className="p-2 bg-[#FFF0E1] rounded-md mt-2">
                  <button className="text-[#FF8811] flex items-center gap-2 ">
                    <FaStar />
                    {singleData.ratingAvg}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className=" flex justify-center items-center gap-2 text-white  mx-auto mt-4">
        <NavLink
          to="/apps"
          className="bg-linear-to-t from-[#9F62F2] to-[#632EE3] px-3 py-2  rounded-sm"
        >
          Show All
        </NavLink>
      </div>
    </div>
  );
};

export default HomeApp;

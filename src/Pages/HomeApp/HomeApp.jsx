import React from "react";
import { FaStar } from "react-icons/fa";
import { LuDownload } from "react-icons/lu";
const HomeApp = ({ data }) => {
  console.log(data);
  return (
    <div>
      <h1>Trending Apps</h1>
      <p>Explore All Trending Apps on the Market developed by us</p>
      <div className="text-center border grid grid-cols-4 gap-5 p-2">
        {data.map((singleData) => (
          <div key={singleData.title} className="card w-68 border p-4">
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
    </div>
  );
};

export default HomeApp;

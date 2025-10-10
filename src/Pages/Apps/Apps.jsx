import React, { useEffect, useState } from "react";
import { FaGithub } from "react-icons/fa6";
import { FaStar } from "react-icons/fa";
import { LuDownload } from "react-icons/lu";
import { IoSearch } from "react-icons/io5";
import useAppData from "../../Hooks/useAppsData";
import { Link } from "react-router";
import Loding from "../Loding/Loding";

const Apps = () => {
  const [search, setSearch] = useState("");
  const [searching, setSearching] = useState(false);
  const { apps } = useAppData();
  const [loading, setLoading] = useState(true);

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearch(value);
    setSearching(true);

    setTimeout(() => {
      setSearching(false);
    }, 500);
  };

  useEffect(() => {
    if (apps && apps.length > 0) {
      setLoading(false);
    }
  }, [apps]);
  if (loading) {
    return <Loding />;
  }
  const term = search.trim().toLocaleLowerCase();

  const searchApp = term
    ? apps.filter((app) => app.title.toLocaleLowerCase().includes(term))
    : apps;
  return (
    <div className="py-10 bg-[#d2d2d25e]">
      <h1 className="text-5xl font-semibold text-center">
        Our All Applications
      </h1>
      <p className="text-center mt-4 text-gray-600">
        Explore All Apps on the Market developed by us. We code for Millions
      </p>
      <div className="w-[85%] mx-auto md:flex flex-wrap justify-between items-center mt-4">
        <h1 className="text-2xl font-semibold mb-2 md:mb-0 lg:mb-0">
          ({searchApp.length}) Apps Found
        </h1>
        <label className="input ">
          <IoSearch />
          {searching && <Loding />}
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value), { handleSearch };
            }}
            type="search"
            placeholder="Search apps"
          />
        </label>
      </div>
      <div>
        <div className="text-center grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-5 p-2  md:w-[85%] mx-auto mt-6 justify-center">
          {searchApp.length > 0 ? (
            searchApp.map((app) => (
              <Link key={app.title} to={`/appDetails/${app.id}`}>
                <div
                  key={apps.title}
                  className="card md:w-68 p-4 shadow-xl/30 bg-white  hover:scale-105 transition ease-out"
                >
                  <figure className=" h-[80%] rounded-xl">
                    <img className=" h-full w-fit" src={app.image} />
                  </figure>
                  <div className="mt-2">
                    <h2 className="text-xl font-semibold text-start">
                      {app.title}
                    </h2>
                    <div className=" flex justify-between items-center">
                      <div className="p-2 bg-[#F1F5E8] rounded-md mt-2">
                        <button className="text-[#00D390] flex items-center gap-2 ">
                          <LuDownload />
                          {app.downloads}
                        </button>
                      </div>
                      <div className="p-2 bg-[#FFF0E1] rounded-md mt-2">
                        <button className="text-[#FF8811] flex items-center gap-2 ">
                          <FaStar />
                          {app.ratingAvg}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <div className="col-span-full">
              <p className="text-4xl font-bold text-gray-600 mb-4">
                No Apps Found
              </p>
              <button
                onClick={() => setSearch("")}
                className="px-4 mt-4 py-2 bg-linear-to-t from-[#9F62F2] to-[#632EE3] text-white rounded transition"
              >
                Show All Apps
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Apps;

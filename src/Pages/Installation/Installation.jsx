// import React from "react";
import { useEffect, useState } from "react";
import { IoSearch } from "react-icons/io5";
import { LuDownload } from "react-icons/lu";
import { FaStar } from "react-icons/fa6";
import { ToastContainer, toast } from "react-toastify";
import useAppData from "../../Hooks/useAppsData";
import React from "react";
import Loding from "../Loding/Loding";
import { NavLink } from "react-router";
const parseDownloads = (d) => {
  if (!d) return 0;
  if (d.endsWith("K")) return parseFloat(d) * 1_000;
  if (d.endsWith("M")) return parseFloat(d) * 1_000_000;
  if (d.endsWith("B")) return parseFloat(d) * 1_000_000_000;
  return parseFloat(d);
};

const Installation = () => {
  const [installation, setInstallation] = useState([]);
  const [sortInstal, setSortInstal] = useState("none");
  const { apps } = useAppData();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (apps && apps.length > 0) {
      setLoading(false);
    }
    const savedList = JSON.parse(localStorage.getItem("instal"));
    if (savedList) setInstallation(savedList);
  }, [apps]);
  if (loading) {
    return <Loding />;
  }
  const sortedItem = (() => {
    if (sortInstal === "downloads-asc") {
      return [...installation].sort(
        (a, b) => parseDownloads(a.downloads) - parseDownloads(b.downloads)
      );
    } else if (sortInstal === "downloads-desc")
      return [...installation].sort(
        (a, b) => parseDownloads(b.downloads) - parseDownloads(a.downloads)
      );
    else {
      return installation;
    }
  })();
  // ================

  const handleRemove = (id) => {
    const existingList = JSON.parse(localStorage.getItem("instal"));
    let updateList = existingList.filter((a) => a.id !== id);
    setInstallation(updateList);
    localStorage.setItem("instal", JSON.stringify(updateList));
    toast.success(`Uninstalled from your Device!`);
  };

  return (
    <div className="p-10 bg-[#d2d2d25e]">
      <ToastContainer />
      <h1 className="text-5xl font-semibold text-center">
        Your Installed Apps
      </h1>
      <p className="text-center mt-4 text-gray-600">
        Explore All Trending Apps on the Market developed by us
      </p>
      <div className="w-[85%] mx-auto md:flex justify-between items-center mt-4">
        <h1 className="text-2xl font-semibold md:mb-0 lg:mb-0 mb-2">
          ({installation.length}) Apps Found
        </h1>
        <label className="form-control w-full max-w-xs">
          <select
            className="select select-bordered"
            value={sortInstal}
            onChange={(e) => setSortInstal(e.target.value)}
            id=""
          >
            <option value="none">sort by size</option>
            <option value="downloads-asc">low-&gt;High</option>
            <option value="downloads-desc">High-&gt;low</option>
          </select>
        </label>
      </div>
      <div className=" w-[85%] mx-auto mt-4 pb-3 space-y-3">
        {sortedItem.length > 0 ? (
          sortedItem.map((item) => (
            <div
              key={item.id}
              className="card flex flex-wrap  md:flex-none card-side bg-base-100 shadow-sm "
            >
              <img
                className="md:w-40 md:h-fit w-full object-cover p-3"
                src={item.image}
                alt={item.title}
              />
              <div className="card-body flex flex-row place-content-between items-center ">
                <div>
                  <h2 className="card-title">{item.title}</h2>
                  <div className="flex gap-4 mt-2">
                    <span className="flex gap-1 items-center text-[#00D390]">
                      <LuDownload />
                      <h2 className="card-title">{item.downloads}</h2>
                    </span>
                    <span className="flex gap-1 items-center text-[#FF8811]">
                      <FaStar />
                      <h2 className="card-title">{item.ratingAvg}</h2>
                    </span>
                    <span className="flex gap-1 items-center text-[#b6b3b3]">
                      <h2 className="card-title">{item.reviews}</h2>
                    </span>
                  </div>
                </div>
                <div className="">
                  <button
                    onClick={() => handleRemove(item.id)}
                    className="btn bg-[#00d390] text-white"
                  >
                    unInstal
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full  text-center p-5">
            <p className="text-4xl font-bold text-gray-600 mb-4">
              No Install Found
            </p>
            <NavLink
              to="/apps"
              className="px-4 mt-4 py-2 bg-linear-to-t from-[#9F62F2] to-[#632EE3] text-white rounded transition"
            >
              Show All Apps
            </NavLink>
          </div>
        )}
      </div>
    </div>
  );
};

export default Installation;

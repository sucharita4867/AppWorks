import React from "react";
import { useEffect, useState } from "react";
import { IoSearch } from "react-icons/io5";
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
  useEffect(() => {
    const savedList = JSON.parse(localStorage.getItem("instal"));
    if (savedList) setInstallation(savedList);
  }, []);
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
  };

  return (
    <div className="mt-4">
      <h1 className="text-5xl font-semibold text-center">
        Your Installed Apps
      </h1>
      <p className="text-center mt-4 text-gray-600">
        Explore All Trending Apps on the Market developed by us
      </p>
      <div className="w-[85%] mx-auto flex justify-between items-center mt-4">
        <h1 className="text-2xl font-semibold">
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
      <div className="border w-[85%] mx-auto mt-4 space-y-2">
        {sortedItem.map((item) => (
          <div
            key={item.id}
            className="card card-side bg-base-100 shadow-sm border"
          >
            <img
              className="w-40 h-28 object-cover"
              src={item.image}
              alt={item.title}
            />
            <div className="card-body">
              <h2 className="card-title">{item.title}</h2>
              <h2 className="card-title">{item.downloads}</h2>
              <p>Click the button to watch on Jetflix app.</p>
              <div className="card-actions justify-end">
                <button
                  onClick={() => handleRemove(item.id)}
                  className="btn btn-primary"
                >
                  unInstal
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Installation;

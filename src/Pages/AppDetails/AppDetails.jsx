import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import useAppData from "../../Hooks/useAppsData";
import downloadImg from "../../assets/icon-downloads.png";
import ratingImg from "../../assets/icon-ratings.png";
import reviewImg from "../../assets/icon-review.png";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Rectangle,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import AppError from "../AppError/AppError";
import Loding from "../Loding/Loding";
import ErrorPage from "../ErrorPage/ErrorPage";
const AppDetails = () => {
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const [installed, setInstalled] = useState(false);
  const { apps } = useAppData();
  const app = apps.find((a) => String(a.id) === id);
  useEffect(() => {
    if (apps && apps.length > 0) {
      setLoading(false);
    }
    if (!app) return;

    const existingList = JSON.parse(localStorage.getItem("instal")) || [];
    const isAlreadyInstalled = existingList.some((p) => p.id === app.id);
    setInstalled(isAlreadyInstalled);
  }, [app, apps]);

  if (loading) {
    return <Loding />;
  }

  if (!app) {
    return <AppError />;
  }

  // useEffect(() => {}, [app.id]);

  const handleInstallationPage = () => {
    const existingList = JSON.parse(localStorage.getItem("instal"));
    let updateList = [];
    if (existingList) {
      const isDuplicate = existingList.some((p) => p.id === app.id);
      if (isDuplicate) return;
      updateList = [...existingList, app];
    } else {
      updateList.push(app);
    }
    localStorage.setItem("instal", JSON.stringify(updateList));
    setInstalled(true);

    toast.success(`Yahoo!!${app.title} Installed successfully!`);
  };
  return (
    <div className="bg-[#d2d2d25e]">
      <div className="w-[85%] mx-auto  py-10 ">
        {!app && <ErrorPage></ErrorPage>}
        <div className="md:flex gap-8 ">
          <figure className=" md:p-3 md:w-[25%] w-full ">
            <img className="w-fit h-full rounded-md" src={app.image} alt="" />
          </figure>
          <div className=" p-2">
            <h1 className="text-2xl font-medium">{app.title}</h1>
            <h1 className="text-xl ">{app.companyName}</h1>
            <hr className="my-6 border-gray-400" />
            <div className=" flex  gap-5">
              <div className=" p-3">
                <img src={downloadImg} alt="" />
                <h1>Downloads</h1>
                <p className="text-2xl font-bold">{app.downloads}</p>
              </div>
              <div className="p-3">
                <img src={ratingImg} alt="" />
                <h1>Average Ratings</h1>
                <p className="text-2xl font-bold">{app.ratingAvg}</p>
              </div>
              <div className="p-3">
                <img src={reviewImg} alt="" />
                <h1>Total Reviews</h1>
                <p className="text-2xl font-bold">{app.reviews}</p>
              </div>
            </div>
            <div className="btn bg-[#00d390] mt-2 text-white">
              <ToastContainer />
              <button onClick={handleInstallationPage} disabled={installed}>
                {installed ? "Installed" : `Install Now  (${app.downloads})`}
              </button>
            </div>
          </div>
        </div>
        <hr className="my-6 border-gray-400" />
        {/* cart */}
        <div className="space-y-3 mt-4">
          <h1 className="text-xl font-semibold mb-3">Ratings</h1>
          <div className=" rounded-xl p-4 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={app.ratings} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" />
                <Tooltip />
                <Legend />
                <Bar dataKey="count" fill="orange" barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <hr className="my-6 border-gray-400" />
        <div>
          <h1 className="text-xl font-semibold mb-3 mt-4">Description</h1>
          <p>{app.description}</p>
        </div>
      </div>
    </div>
  );
};

export default AppDetails;

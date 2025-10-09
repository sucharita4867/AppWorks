import React from "react";
import { useParams } from "react-router";
import useAppData from "../../Hooks/useAppsData";

const AppDetails = () => {
  const { id } = useParams();
  const { apps, loading } = useAppData();
  const app = apps.find((a) => String(a.id) === id);
  console.log(app);
  if (loading) {
    return <p>Loading...</p>;
  }
  const handleInstallationPage = () => {
    const existingList = JSON.parse(localStorage.getItem("instal"));
    let updateList = [];
    if (existingList) {
      const isDuplicate = existingList.some((p) => p.id === app.id);
      if (isDuplicate) return alert("alredy ache");
      updateList = [...existingList, app];
    } else {
      updateList.push(app);
    }
    localStorage.setItem("instal", JSON.stringify(updateList));
  };
  return (
    <div className="w-[85%] mx-auto border py-10">
      <div className="flex border">
        <figure className="border p-3 w-[25%] ">
          <img className="w-fit h-fit" src={app.image} alt="" />
        </figure>
        <div className="border">
          <h1>
            {app.companyName}:{app.title}
          </h1>
          <div className="border flex ">
            <div className="border">
              <h1>Downloads</h1>
              <p>{app.downloads}</p>
            </div>
            <div className="border">
              <h1>Downloads</h1>
              <p>{app.downloads}</p>
            </div>
            <div className="border">
              <h1>Downloads</h1>
              <p>{app.downloads}</p>
            </div>
          </div>
          <div className="btn">
            <button onClick={handleInstallationPage}>install</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppDetails;

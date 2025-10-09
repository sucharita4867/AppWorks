import React, { Suspense } from "react";
import HomeApp from "../HomeApp/HomeApp";
import Apps from "../Apps/Apps";

const HomeApps = ({ data }) => {
  console.log(data);
  return (
    <div>
      <Suspense fallback={<p>Loading...</p>}>
        {/* {data.map((singleData) => (
          <HomeApp key={singleData.title} singleData={singleData}></HomeApp>
        ))} */}
        <HomeApp data={data}></HomeApp>
        <Apps data={data}></Apps>
      </Suspense>
    </div>
  );
};

export default HomeApps;

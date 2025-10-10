import React, { Suspense } from "react";
import HomeApp from "../HomeApp/HomeApp";
import Apps from "../Apps/Apps";
import Loding from "../Loding/Loding";

const HomeApps = ({ data }) => {
  return (
    <div>
      <Suspense fallback={<Loding />}>
        {/* {data.map((singleData) => (
          <HomeApp key={singleData.title} singleData={singleData}></HomeApp>
        ))} */}
        <HomeApp data={data}></HomeApp>
      </Suspense>
    </div>
  );
};

export default HomeApps;

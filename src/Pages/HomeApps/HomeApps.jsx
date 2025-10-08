import React, { Suspense } from "react";
import HomeApp from "../HomeApp/HomeApp";

const HomeApps = ({ data }) => {
  return (
    <div>
      <Suspense fallback={<p>Loading...</p>}>
        {/* {data.map((singleData) => (
          <HomeApp key={singleData.title} singleData={singleData}></HomeApp>
        ))} */}
        <HomeApp data={data}></HomeApp>
      </Suspense>
    </div>
  );
};

export default HomeApps;

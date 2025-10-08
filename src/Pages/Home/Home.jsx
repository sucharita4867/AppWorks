import React from "react";
import Banner from "../../Components/Banner/banner";
import HomeApps from "../HomeApps/HomeApps";
import { useLoaderData } from "react-router";

const Home = () => {
  const data = useLoaderData();
  console.log(data);
  // const homeAppPromise = fetch("./AppData.json")
  //   .then((res) => res.json())
  //   .then((data) => console.log(data));
  // console.log(homeAppPromise);
  return (
    <div>
      <Banner></Banner>
      <HomeApps data={data}></HomeApps>
    </div>
  );
};

export default Home;

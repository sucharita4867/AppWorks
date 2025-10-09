import React from "react";
import { createBrowserRouter } from "react-router";
import Root from "../Pages/Root/Root";
import ErrorPage from "../Pages/ErrorPage/ErrorPage";
import Home from "../Pages/Home/home";
import Apps from "../Pages/Apps/Apps";
import Installation from "../Pages/Installation/Installation";
import AppDetails from "../Pages/AppDetails/AppDetails";

const lodeData = async () => {
  const response = await fetch("../AppData.json");
  const data = await response.json();
  return data;
};

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        loader: lodeData,
        path: "/",
        Component: Home,
        hydrateFallbackElement: <p>Loading...</p>,
      },
      {
        path: "/apps",
        Component: Apps,
        loader: lodeData,
      },
      {
        path: "/Installation",
        Component: Installation,
      },
      {
        path: "/appDetails/:id",
        element: <AppDetails></AppDetails>,
      },
      {
        path: "*",
        Component: ErrorPage,
      },
    ],
  },
]);

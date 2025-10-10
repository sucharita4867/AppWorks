import React from "react";
import { createBrowserRouter } from "react-router";
import Root from "../Pages/Root/Root";
import ErrorPage from "../Pages/ErrorPage/ErrorPage";
import Apps from "../Pages/Apps/Apps";
import Installation from "../Pages/Installation/Installation";
import AppDetails from "../Pages/AppDetails/AppDetails";
import Home from "../Pages/Home/Home";
import AppError from "../Pages/AppError/AppError";

const lodeData = async () => {
  const response = await fetch("../AppPageData.json");
  const data = await response.json();
  return data;
};
const appPageData = async () => {
  const responseData = await fetch("../AppData.json");
  const item = await responseData.json();
  console.log(item);
  return item;
};
export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage />,
    children: [
      {
        loader: appPageData,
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
        element: <AppDetails />,
      },
      { path: "*", element: <ErrorPage /> },
    ],
  },
]);

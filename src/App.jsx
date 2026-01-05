import React from "react";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import Home from "./Pages/Home";
import About from "./Pages/About";
import FAQ from "./Pages/FAQ";
import Location from "./Pages/Location";
import Contact from "./Pages/Contact";
import Navigation from "./Pages/Navigation/Navigation";
import Enroll from "./Pages/Enrollnow";
import Register from "./Components/Homecomponent/Register";
import Explore from "./Components/Homecomponent/Explore";
const App = () => {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<Navigation />}>
        {" "}
        <Route path="/" element={<Home />} />{" "}
        <Route path="/about" element={<About />} />{" "}
        <Route path="/location" element={<Location />} />{" "}
        <Route path="/faq" element={<FAQ />} />{" "}
        <Route path="/contact" element={<Contact />} />{" "}
        <Route path="/enroll" element={<Enroll />} />{" "}
        {/*This is welcome page buttons links */}{" "}
        <Route path="/register" element={<Register />} />{" "}
        <Route path="/explore" element={<Explore />} />{" "}
      </Route>
    )
  );
  return (
    <div className="font-roboto">
      {" "}
      <RouterProvider router={router} />{" "}
    </div>
  );
};
export default App;

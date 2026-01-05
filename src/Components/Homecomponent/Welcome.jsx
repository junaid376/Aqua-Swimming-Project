import React from "react";
import img1 from "../../Assets/Pictures/swimming-7878993_1280 1.png";
import img2 from "../../Assets/Pictures/image.png";
import { HiOutlineLightBulb } from "react-icons/hi";
import { RiFlag2Line } from "react-icons/ri";
import { Link } from "react-router-dom";
const Welcome = () => {
  return (
    <div className="flex w-[100%] h-[500px] mt-20 mb-20 ">
      {/* Left images */}
      <div className="flex w-[50%] h-full gap-6">
        <img src={img1} alt="" className="w-1/2 mb-20 rounded-lg ml-10 hover:shadow-[0_0_20px_5px_rgba(59,130,246,0.5)] transition-shadow duration-300" />
        <img src={img2} alt="" className="w-1/2 rounded-lg hover:shadow-[0_0_20px_5px_rgba(59,130,246,0.5)] transition-shadow duration-300" />
      </div>

      {/* Right text */}
      <div className="w-[50%] h-full flex flex-col r pl-14 pr-10 ">
        <h5 className="text-orange-400 font-bold">
          WELCOME TO BUBBLES ACADEMY
        </h5>
        <h1 className="text-3xl pr-40 font-bold mt-4">
          Where Confidence Begins with Every Splash
        </h1>
        <p className="text-black mt-3 pr-10 text-sm text-gray-700">
          At Bubbles Academy, we believe every child deserves a joyful, safe,
          and inspiring introduction to the water. From babies to young
          swimmers, our programs help children grow in confidence, skill, and
          love for swimming — all in a warm, family-centered environment.
        </p>

        <div className="flex pt-6">
          <p className="text-8xl pr-3 text-orange-400">
            <HiOutlineLightBulb />
          </p>

          <div>
            <h1 className="text-2xl font-bold ">Our Vision</h1>
            <p className="text-sm text-gray-700">
              To create a world where every child feels confident, safe,
              <br /> and joyful in the water — building stronger, happier
              communities <br /> one swim at a time.
            </p>
          </div>
        </div>

        <div className="flex pt-4">
          <p className="text-7xl pl-6 pr-4 text-orange-400">
            <RiFlag2Line />
          </p>

          <div>
            <h1 className="text-2xl font-bold ">Our Mission</h1>
            <p className="text-sm text-gray-700">
              To create a world where every child feels confident, safe,
              <br /> and joyful in the water — building stronger, happier
              communities <br /> one swim at a time.
            </p>
          </div>
        </div>
        <div className="mt-10">
          <Link to="/explore">
            <button
              className="w-32 flex-shrink-0 px-4 py-1.5 bg-orange-500 text-white text-sm font-medium
   rounded-md shadow hover:bg-blue-600 active:scale-95 transition-all duration-200 mr-5"
            >
              Explore classes{" "}
            </button>
          </Link>

          <Link to="/register">
            <button
              className="w-32 flex-shrink-0 px-4 py-1.5 bg-blue-500 text-white text-sm font-medium
   rounded-md shadow hover:bg-orange-600 active:scale-95 transition-all duration-200"
            >
              Register Now{" "}
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Welcome;

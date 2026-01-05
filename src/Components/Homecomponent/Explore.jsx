import React from "react";
import picture from "../../Assets/Pictures/3.png";
import { swimlist } from '../../Utlis/ourprogramms';
import { Link } from "react-router-dom";

const Explore = () => {
  return (
    <div>
      {/* Hero Section */}
      <div className="relative">
        <img
          src={picture}
          alt=""
          className="w-full h-[65vh] md:h-[80vh] -mt-24 overflow-hidden object-cover"
        />
        <div className="absolute inset-0 bg-black/30"></div>
        
        <h1 className="     absolute top-1/2 left-16 -translate-y-1/2 text-6xl text-white font-bold z-40">
          Explore Classes
        </h1>
      </div>

      {/* Intro text */}
      <div className="text-center mt-9">
        <h2 className="text-3xl text-black font-semibold">
          Our Most Popular Courses
        </h2>
        <p className="text-gray-700 text-sm mt-3">
          Helping children of all ages learn to swim confidently, safely, and joyfully.
        </p>
      </div>

      {/* 2x2 Grid of Swim Programs */}
      <div className="max-w-7xl mx-auto px-4 md:px-18 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {swimlist.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="overflow-hidden">
                <img
                  src={item.img}
                  alt={item.heading}
                  className="w-full h-48 object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              <div className="p-6 flex flex-col flex-grow text-center">
                <h3 className="text-2xl font-semibold mb-2 text-blue-500">
                  {item.heading}
                </h3>
                <p className="text-gray-700 flex-grow">{item.disc}</p>
                <div className="mt-4">
                  <Link to="/register">
                    <button className="bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-orange-600 transition-colors duration-300">
                      {item.btn}
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Explore;

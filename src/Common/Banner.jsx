import React, { useState, useEffect } from "react";
import img1 from "../Assets/Pictures/sllide.jpg";
import img2 from "../Assets/Pictures/2.png";
import img3 from "../Assets/Pictures/3.png";
import rec from "../Assets/Pictures/rec.png";
import { Link } from "react-router-dom";

const Banner = () => {
  const images = [img1, img2, img3];

  const bannerTexts = [
    {
      title: "Building Confidence",
      subtitle: "Safety & Joy in Every Splash",
      description:
        "At Bubbles Academy, we nurture a lifelong love for swimming through fun, safe, and family-focused lessons.",
      btn1: "Explore Classes",
      btn2: "Register Now",
    },
    {
      title: "Discover New Adventures",
      subtitle: "Explore, Learn & Grow",
      description:
        "Our activities keep your kids happy and active while building confidence.",
      btn1: "Explore Classes",
      btn2: "Register Now",
    },
    {
      title: "Friendship & Fun",
      subtitle: "Creating Memories Together",
      description:
        "A place where every child feels welcome and confident in the water.",
      btn1: "Explore Classes",
      btn2: "Register Now",
    },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-[80vh] overflow-hidden -mt-24">
      {/* Banner images */}
      {images.map((img, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <img src={img} alt="" className="w-full h-full object-cover" />
        </div>
      ))}

      {/* Overlay image */}
      <img
        src={rec}
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-90 z-20 pointer-events-none"
      />

      {/* Text content */}
      <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-16 text-white z-30">
        <h2 className="text-2xl md:text-4xl font-bold mb-2">
          {bannerTexts[current].title}
          <br />
          {bannerTexts[current].subtitle}
        </h2>

        <p className="text-sm mt-2 max-w-xl">
          {bannerTexts[current].description}
        </p>

        <div className="flex gap-4 mt-8">
          <Link to="/explore">
            <button className="w-32 px-4 py-1.5 bg-orange-500 text-white text-sm font-medium rounded-md hover:bg-blue-600 transition">
              {bannerTexts[current].btn1}
            </button>
          </Link>
   <Link to="/register">
          <button className="w-32 px-4 py-1.5 bg-blue-400 text-white text-sm font-medium rounded-md hover:bg-orange-600 transition">
            {bannerTexts[current].btn2}
          </button>
          </Link>
        </div>
      </div>

      {/* Dots */}
      <div className="absolute top-1/2 right-4 -translate-y-1/2 flex flex-col gap-2 z-40">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-4 h-4 rounded-full border-2 border-white ${
              current === index ? "bg-orange-500" : "bg-gray-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Banner;

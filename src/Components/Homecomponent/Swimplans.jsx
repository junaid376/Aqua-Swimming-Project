import React from "react";
import pic from "../../Assets/Pictures/classes_bg.png";
import { stickerlist } from "../../Common/stickers";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Swimplans = () => {
  // ⭐ Slider settings
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: true,
  };

  return (
    <div className="relative w-full">

      {/* Background Image */}
      <img
        src={pic}
        alt=""
        className="w-full h-[470px] object-cover"
      />

      {/* Title */}
      <h1 className="absolute top-6 left-1/2 -translate-x-1/2 
                     text-3xl font-bold text-black text-center z-50">
        Swim Plans & Benefits
      </h1>

      {/* Description */}
      <p className="absolute top-18 left-1/2 -translate-x-1/2 
                    w-[80%] text-center text-black text-sm px-15 z-50">
        Flexible Schedules & Easy Make-Up Classes • Morning, Evening & Weekend Options • 
        Track Progress with the Bubbles App • Family & Sibling Discounts.
      </p>

      {/* ⭐ Slider container with padding so arrows show ⭐ */}
      <div className="absolute top-32 left-1/2 -translate-x-1/2 
                      w-[95%] px-10 z-50">

        <Slider {...settings}>
          {stickerlist.map((data) => (
            <div key={data.id} className="flex justify-center px-3">

              <div className="group bg-white backdrop-blur-lg shadow-lg 
                              w-[250px] p-3 rounded-xl text-center 
                              relative overflow-hidden">

                {/* Top Blue Header */}
                <div className="bg-blue-500 rounded-md py-6 
                                transition-colors duration-300 
                                group-hover:bg-orange-400">
                  <h2 className="font-bold text-2xl text-white">{data.heading}</h2>
                  <p className="text-md text-white">{data.disc}</p>
                </div>

                {/* Animated Waves */}
                <div className="absolute -top-7 left-0 w-full h-full 
                                overflow-hidden pointer-events-none">
                  <div className="flex w-[200%] h-full animate-wave">
                    <img src={data.wave1} alt="" className="w-[100%] h-full" />
                    <img src={data.wave1} alt="" className="w-[100%] h-full" />
                  </div>
                </div>

                {/* Price Section */}
                <p className="text-sm mt-5">{data.disc2}</p>

                <p className="font-bold text-5xl mt-2">
                  {data.price}
                  <span className="text-[10px] font-normal">{data.month}</span>
                </p>

                {/* Enroll Button */}
                <button className="bg-blue-400 px-2 py-1 w-[120px] mt-5 
                                   rounded-[5px] transition-colors 
                                   duration-300 hover:bg-orange-400">
                  Enroll Now
                </button>
              </div>

            </div>
          ))}
        </Slider>

      </div>
    </div>
  );
};

export default Swimplans;

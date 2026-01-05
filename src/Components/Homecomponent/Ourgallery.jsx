import React, { useState } from "react";
import pic1 from "../../Assets/Pictures/r1.png";
import pic2 from "../../Assets/Pictures/R2.png";
import pic3 from "../../Assets/Pictures/r3.png";
import pic4 from "../../Assets/Pictures/r4.png";
import pic5 from "../../Assets/Pictures/r5.png";
import pic6 from "../../Assets/Pictures/r6.png";
import pic7 from "../../Assets/Pictures/r7.png";
import pic8 from "../../Assets/Pictures/r8.png";

const Ourgallery = () => {

  const images = [pic1, pic2, pic3, pic4, pic5, pic6, pic7, pic8];

  const [openImage, setOpenImage] = useState(null);

  return (
    <div className="mt-20">
      {/* Titles */}
      <h1 className="text-center text-orange-500 font-bold">GALLERY</h1>
      <h1 className="text-center text-3xl font-bold mt-3">
        FROM OUR GALLERY
      </h1>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10 px-4 md:px-20">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt=""
            className="w-full h-52 object-cover rounded-mg cursor-pointer hover:scale-105 transition-all"
            onClick={() => setOpenImage(img)}
          />
        ))}
      </div>

      {/* Modal Popup */}
      {openImage && (
        <div
          className="fixed inset-0 bg-black/70 flex justify-center items-center z-50"
          onClick={() => setOpenImage(null)}
        >
          <img
            src={openImage}
            className="w-[80%] md:w-[50%] rounded-lg shadow-lg"
            alt=""
          />
        </div>
      )}
    </div>
  );
};

export default Ourgallery;
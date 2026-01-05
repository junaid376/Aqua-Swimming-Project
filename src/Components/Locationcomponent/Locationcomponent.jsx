import React from "react";
import { leftlist } from "../../Utlis/Contactleft";
import picture from "../../Assets/Pictures/1b.png";
import rec from "../../Assets/Pictures/rec.png";

const Locationcomponent = () => {
  return (
    <div>
      {/* Hero Section */}
      <div className="relative">
        {/* Background Image */}
        <img
          src={picture}
          alt=""
          className="w-full h-[65vh] md:h-[80vh] -mt-24 object-cover"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0"></div>

        {/* Heading */}
        <div className="absolute top-1/2 left-16 -translate-y-1/2 text-6xl text-white font-bold z-40">
          About Us
        </div>

        {/* Decorative overlay image */}
        <img
          src={rec}
          alt="overlay"
          className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
        />
      </div>

      {/* Branch Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-20 px-6">
        {[1, 2, 3, 4].map((_, i) => (
          <div key={i} className="bg-gray-100 rounded-lg p-6">
            <h1 className="text-center text-orange-500 font-bold pb-4">
              Branch one : Saddar Road
            </h1>

            {leftlist.map((data, index) => (
              <div key={index} className="flex items-center gap-4 mb-4">
                <div className="text-xl bg-blue-100 rounded border border-blue-600 w-10 h-10 flex items-center justify-center">
                  {data.icon}
                </div>
                <p className="text-sm text-gray-700">{data.disc}</p>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Map Section */}
      <div className="w-full h-[300px] mt-20">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6607.184797583563!2d71.513198!3d34.013506!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38d925585c9e2c85%3A0x4bdfb0b9e0b0c6c3!2sDeans%20Trade%20Center%2C%20Peshawar!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
          className="w-full h-full border-0"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Deans Trade Center Map"
        ></iframe>
      </div>
    </div>
  );
};

export default Locationcomponent;

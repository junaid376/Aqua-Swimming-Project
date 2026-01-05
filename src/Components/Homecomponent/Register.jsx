import React from 'react';
import picture from '../../Assets/Pictures/3.png';
import rec from '../../Assets/Pictures/rec.png';
import { leftlist } from '../../Utlis/Contactleft';
import { LuFacebook } from "react-icons/lu";
import { AiOutlineInstagram, AiOutlineYoutube } from "react-icons/ai";

const Register = () => {
  return (
    <div>
      {/* ================= Hero Section ================= */}
      <div className="relative">
        <img
          src={picture}
          alt=""
          className="w-full h-[65vh] md:h-[80vh] -mt-24 object-cover"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/30"></div>

        {/* Hero Text */}
        <div className="absolute top-1/2 left-16 -translate-y-1/2 text-6xl text-white font-bold z-40">
          Register Now
        </div>

        {/* Decorative overlay */}
        <img
          src={rec}
          alt="overlay"
          className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
        />
      </div>

      {/* ================= Form & Contact Info Section ================= */}
      <div className="flex flex-col lg:flex-row max-w-6xl mx-auto mt-10 gap-10 px-6">

        {/* --------- Form Section --------- */}
        <div className="flex-1">
          <h1 className='text-4xl my-8 font-bold'>Connect Wih Us</h1>
          {/* First & Last Name */}
          <div className="flex flex-col md:flex-row gap-6 mb-5">
            <input
              type="text"
              placeholder="First Name"
              className="flex-1 p-3 outline-none border border-gray-300 rounded bg-gray-200"
            />
            <input
              type="text"
              placeholder="Last Name"
              className="flex-1 p-3 outline-none border border-gray-300 rounded bg-gray-200"
            />
          </div>

          {/* Email & Phone */}
          <div className="flex flex-col md:flex-row gap-6 mb-5">
            <input
              type="email"
              placeholder="Email Address"
              className="flex-1 p-3 outline-none border border-gray-300 rounded bg-gray-200"
            />
            <input
              type="text"
              placeholder="Phone Number"
              className="flex-1 p-3 outline-none border border-gray-300 rounded bg-gray-200"
            />
          </div>

          {/* Message */}
          <div className="mb-5">
            <textarea
              placeholder="Your Message"
              rows="6"
              className="w-full p-3 outline-none border border-gray-300 rounded bg-gray-200 resize-none"
            ></textarea>
          </div>

          {/* Send Button */}
          <button className="bg-blue-500 text-white px-8 py-3 rounded hover:bg-orange-500 transition-colors duration-300">
            Send Message
          </button>
        </div>

        {/* --------- Contact Info Section --------- */}
        <div className='w-full lg:w-[35%] h-auto p-6 flex flex-col gap-6 pt-28 pl-'>
          {leftlist.map((data, index) => (
            <div key={index} className="flex items-center gap-4">
              <div className='text-3xl bg-blue-100 rounded border border-blue-600 w-16 h-16 flex items-center justify-center'>
                {data.icon}
              </div>
              <div>
                <h1 className='font-semibold'>{data.heading}</h1>
                <p className='text-sm'>{data.disc}</p>
              </div>
            </div>
          ))}

          {/* Social Icons */}
          <div className='flex gap-4 text-4xl mt-6'>
            <LuFacebook className="hover:text-red-500 transition-colors duration-300 rounded-full bg-blue-900 p-2 text-white" />
            <AiOutlineInstagram className="hover:text-red-500 transition-colors duration-300 rounded-full bg-pink-900 p-2 text-white" />
            <AiOutlineYoutube className="hover:text-red-500 transition-colors duration-300 rounded-full bg-red-800 p-2 text-white" />
          </div>
        </div>

      </div>
    </div>
  );
};

export default Register;


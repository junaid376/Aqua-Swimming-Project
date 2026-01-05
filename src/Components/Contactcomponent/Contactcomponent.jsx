import React from 'react'
import picture from '../../Assets/Pictures/3.png';
import rec from '../../Assets/Pictures/rec.png';
import { leftlist } from '../../Utlis/Contactleft';
import { LuFacebook } from "react-icons/lu";
import { AiOutlineInstagram, AiOutlineYoutube } from "react-icons/ai";

const Contactcomponent = () => {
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
  <div className="absolute inset-0 bg-black/30"></div>

  {/* Text */}
  <div className="absolute top-1/2 left-16 transform -translate-y-1/2 text-6xl text-white font-bold z-40">
    Contact Us
  </div>

  {/* Optional decorative image */}
  <img
    src={rec}
    alt="overlay"
    className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
  />
</div>

      {/* Form Section */}
      <div className='w-full flex'>
        
        {/* Left Side */}
        <div className='w-[65%] h-[500px] px-20 py-16'>
          <h1 className='text-2xl mb-8 font-semibold'>Write your message here</h1>

          {/* First Name & Last Name */}
          <div className="flex gap-6 mb-5">
            <input
              type="text"
              placeholder="First Name"
              className="w-1/2 p-3 outline-none border border-gray-300 rounded bg-gray-200"
            />
            <input
              type="text"
              placeholder="Last Name"
              className="w-1/2 p-3 outline-none border border-gray-300 rounded bg-gray-200"
            />
          </div>

          {/* Email & Phone */}
          <div className="flex gap-6 mb-5">
            <input
              type="email"
              placeholder="Email Address"
              className="w-1/2 p-3 outline-none border border-gray-300 rounded bg-gray-200"
            />
            <input
              type="text"
              placeholder="Phone Number"
              className="w-1/2 p-3 outline-none border border-gray-300 rounded bg-gray-200"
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
          <button className="bg-blue-500 text-white px-8 py-3 rounded hover:bg-orange-500">
            Send Message
          </button>
        </div>

        {/* Right Side */}
        <div className='w-[35%] h-[500px] p-6 flex flex-col gap-6 pt-[120px]'>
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

      {/* Branches Section */}
            <h1 className='text-4xl mb-8 ml-20 pt-20'>Our Branches</h1>
      <div className='mx-15 my-20 '>

  <div className='flex gap-4 '>
<div  className=' bg-gray-100 rounded p-6 px-10'>
  <h1 className='text-center text-orange-400 font-bold pb-2'>Branch one : Saddar Road</h1>
        {leftlist.map((data, index) => (
          <div key={index} className="flex items-center gap-4 mb-4 ">
            <div className='text-xl bg-blue-100 rounded border border-blue-600 w-10 h-10 flex items-center justify-center'>
              {data.icon}
            </div>
            <div>
             
              <p className='text-sm'>{data.disc}</p>
            </div>
          </div>
        ))}
        </div>
<div className=' bg-gray-100 rounded p-6 px-10'>
    <h1 className='text-center text-orange-400 font-bold pb-2'>Branch one : Saddar Road</h1>
         {leftlist.map((data, index) => (
          <div key={index} className="flex items-center gap-4 mb-4">
            <div className='text-xl bg-blue-100 rounded border border-blue-600 w-10 h-10 flex items-center justify-center'>
              {data.icon}
            </div>
            <div>
              <p className='text-sm'>{data.disc}</p>
            </div>
          </div>
        ))}
        </div>
<div className=' bg-gray-100 rounded p-6 px-10'>
    <h1 className='text-center text-orange-400 font-bold pb-2'>Branch one : Saddar Road</h1>
         {leftlist.map((data, index) => (
          <div key={index} className="flex items-center gap-4 mb-4">
            <div className='text-xl bg-blue-100 rounded border border-blue-600 w-10 h-10 flex items-center justify-center'>
              {data.icon}
            </div>
            <div>
         
              <p className='text-sm'>{data.disc}</p>
            </div>
          </div>
        ))}
</div>
<div className=' bg-gray-100 rounded p-6 px-10'>
    <h1 className='text-center text-orange-400 font-bold pb-2'>Branch one : Saddar Road</h1>
         {leftlist.map((data, index) => (
          <div key={index} className="flex items-center gap-4 mb-4">
           <div className='text-xl bg-blue-100 rounded border border-blue-600 w-10 h-10 flex items-center justify-center'>
              {data.icon}
            </div>
            <div>
         
              <p className='text-sm'>{data.disc}</p>
            </div>
          </div>
        ))}
        </div>
</div>
      </div>
        <div className="w-full h-[300px]">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6607.184797583563!2d71.513198!3d34.013506!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38d925585c9e2c85%3A0x4bdfb0b9e0b0c6c3!2sDeans%20Trade%20Center%2C%20Peshawar!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
        className="w-full h-full border-0"
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Deans Trade Center Map"
      ></iframe>
    </div>
    </div>
  )
}

export default Contactcomponent

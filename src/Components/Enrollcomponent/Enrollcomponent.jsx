import React from "react";
import picture from '../../Assets/Pictures/3.png';
import pic from '../../Assets/Pictures/enroll.png'
const Enroll = () => {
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
        <h1 className="absolute top-45 left-15 text-6xl text-white font-bold">
          Enroll Now
        </h1>
      </div>

      {/* Heading */}
      <h1 className="mt-10 text-3xl text-center">Still Have Question?</h1>
      <h1 className="mt-3 text-md text-center text-gray-700">
        Please complete our contact form to schedule a call at your convenience and our team will be in touch shortly.
      </h1>

      {/* Form Section */}
      <div className="w-full h-auto pr-20 pl-20 flex justify-start mt-10">
        {/* Left Form */}
        <div className="w-[65%] p-8">
          <form className="space-y-4">
            {/* First Name & Last Name */}
            <div className="flex gap-4">
              <input
                type="text"
                placeholder="Parent First Name"
                className="w-1/2 p-3 border border-gray-300 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="Parent Last Name"
                className="w-1/2 p-3 border border-gray-300 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Email & Phone */}
            <div className="flex gap-4">
              <input
                type="email"
                placeholder="Email Address"
                className="w-1/2 p-3 border border-gray-300 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-1/2 p-3 border border-gray-300 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Choose Location & Age of Child */}
            <div className="flex gap-4">
              <select className="w-1/2 p-3 border border-gray-300 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Select Location</option>
                <option>Deans Trade Center, Peshawar</option>
                <option>Another Location</option>
              </select>
              <input
                type="number"
                placeholder="Age of Child"
                className="w-1/2 p-3 border border-gray-300 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Comments */}
            <div>
              <textarea
                placeholder="Comments"
                className="w-full p-3 border border-gray-300 rounded bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={4}
              ></textarea>
            </div>

            {/* Optional Tick */}
            <div className="flex items-start gap-2 text-sm">
              <input type="checkbox" className="mt-1" />
              <span className="text-gray-700 text-[12px]">
               <span className="text-blue-800 font-bold "> Optional</span>: I would like to receive marketing and account notification text messages from Aqua-Tots Swim Schools. Msg & data rates may apply. Msg frequency varies. Reply HELP for help or STOP to cancel. 
                <a href="#" className="underline">Privacy Policy</a> & <a href="#" className="underline">Terms</a>
              </span>
            </div>

            {/* Submit Button */}
            <div>
              <button
                type="submit"
                className="bg-blue-600 text-white px-12 py-3 rounded hover:bg-blue-700 transition"
              >
                Submit
              </button>
            </div>
          </form>
        </div>

        {/* Right Side (Pink Box) */}
        <div className="w-[50%] h-[500px] ">
<img src={pic} alt="" className="h-[480px] pl-18" />
        </div>
      </div>
    </div>
  );
};

export default Enroll;

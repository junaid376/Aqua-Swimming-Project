import React, { useState } from "react";
import img1 from "../../Assets/Pictures/sllide.jpg";
import rec from "../../Assets/Pictures/rec.png";
import { IoIosArrowDown } from "react-icons/io";

const FAQcomponent = () => {
  const [open, setOpen] = useState(null);

  const isAnyOpen = open !== null;

  // Button Logic
  const openFromButton = (btn) => {
    if (btn === 1) setOpen(1);
    if (btn === 2) setOpen(2);
    if (btn === 3) setOpen(3);
  };

  // Dropdown click logic
  const toggleDropdown = (num) => {
    setOpen(open === num ? null : num);
  };

  // Check if open
  const isOpen = (num) => open === num;

  return (
    <div className="w-full">

      {/* ================= Background Image Section ================= */}
      <div className="relative w-full h-[65vh] md:h-[80vh] -mt-24 overflow-hidden ">
        <img
          src={img1}
          alt=""
          className={`w-full h-full object-cover transition-transform duration-500 
          ${isAnyOpen ? "scale-110" : "scale-100"}`}
        />

        <img
          src={rec}
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-50 pointer-events-none"
        />
        <h1 className="absolute top-40 text-5xl font-bold left-14 text-white">FAQ</h1>
      </div>

      
      {/* ================= FAQ Title ================= */}
      <div className="text-center mt-6">
      
        <h1 className="text-3xl font-bold text-black pb-1">
          Frequently Asked Questions
        </h1>
      </div>

      {/* ================= Buttons ================= */}
      <div className="flex justify-center gap-4 mt-5">
        <button
          onClick={() => openFromButton(1)}
          className="px-4 py-2 bg-green-700 text-white rounded-md"
        >
          Swim Lessons
        </button>

        <button
          onClick={() => openFromButton(2)}
          className="px-4 py-2 bg-green-700 text-white rounded-md"
        >
          Schedule
        </button>

        <button
          onClick={() => openFromButton(3)}
          className="px-4 py-2 bg-green-700 text-white rounded-md"
        >
          Payment
        </button>
      </div>

  <h1 className="text-xl font-bold text-black text-center p-10">
          Some important FAQs
        </h1>

      {/* ================= Dropdowns ================= */}
      <div className="max-w-3xl mx-auto w-full px-5">
        {[
          "What age can my child start swimming lessons?",
          "What time of year can I enroll my child in swim lessons?",
          "What training do your instructors receive?",
          "Can I take photos of my child during their swim lesson?",
          "If my child takes a break over the winter, will they forget everything?",
          "Can I take photos of my child during their swim lesson?",
        ].map((title, index) => {
          const num = index + 1;
          const active = isOpen(num);

          return (
            <div
              key={num}
              onClick={() => toggleDropdown(num)}
              className={`cursor-pointer mb-3 p-4 transition-all duration-300 ease-in-out
              ${
                active
                  ? "bg-blue-100 border border-blue-300 rounded-lg shadow-md scale-[1.02]"
                  : "bg-gray-100 border border-gray-200 rounded-md hover:bg-gray-200"
              }`}
            >
              {/* Question */}
              <div className="flex justify-between items-center">
                <h1 className="text-lg font-semibold text-gray-800">
                  {title}
                </h1>

                {/* Arrow */}
                <span
                  className={`transition-transform duration-300 ${
                    active ? "rotate-180 text-blue-600" : "rotate-0"
                  }`}
                >
                  <IoIosArrowDown />
                </span>
              </div>

              {/* Answer */}
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out
                ${
                  active
                    ? "max-h-40 opacity-100 mt-3 translate-y-0"
                    : "max-h-0 opacity-0 -translate-y-2"
                }`}
              >
                <p className="text-gray-700">
                  We begin teaching children to swim as young as four months old, but if your child is older than that, go ahead and
                  We begin teaching children to swim as young as four months old, but if your child is older than that, go ahead and start now—there’s always time to learn! The proven Aqua-Tots curriculum is designed to teach children 
                  of all ages and abilities how to become safe and confident swimmers for life. start now—there’s always time to learn! The proven Aqua-Tots curriculum is designed to teach children of all ages and abilities how to become safe and confident swimmers for life. {num}.
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FAQcomponent;

import React from "react";
import { NavLink, Link } from "react-router-dom";
import { menu } from "../../Utlis/menu";
import logo from "../../Assets/Pictures/logo.svg";
import { FiFacebook, FiInstagram, FiYoutube } from "react-icons/fi";

const Headercomponent = () => {
  return (
    <div className="w-full relative z-50 h-24">
      {/* Gradient overlay without blur */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-blue/20 pointer-events-none"></div>

      {/* Header content */}
      <div className="relative z-10 max-w-7xl mx-auto flex items-center pl-14 pr-14 justify-between  h-full">
        {/* Logo */}
        <Link to='/'>
        <img src={logo} alt="Logo" className="w-20 h-20" />
        </Link>

        {/* Menu */}
        <div className="flex gap-8 items-center text-white">
          {menu?.map((item) => (
            <NavLink className={({ isActive }) => (isActive ? "text-orange-600 transition-all" : "")} to={item?.path}>{item?.name}</NavLink>
          ))}
        </div>

        {/* Social Icons + Enroll Button */}
        <div className="flex gap-4 items-center text-white">
          <FiFacebook className="hover:text-orange-500 cursor-pointer" />
          <FiInstagram className="hover:text-orange-500 cursor-pointer" />
          <FiYoutube className="hover:text-orange-500 cursor-pointer" />

          <Link
            to="/enroll"
            className="bg-orange-500 text-white  rounded px-4 py-2 hover:bg-orange-600 transition-colors"
          >
            ENROLL NOW
          </Link>
        </div>

        {/* Thin white line below header */}
        <div className="absolute bottom-0 left-0 right-0 px-14">
          <div className="h-px w-full bg-white opacity-50"></div>
        </div>
      </div>
    </div>
  );
};

export default Headercomponent;

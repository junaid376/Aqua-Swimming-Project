import React from 'react';
import footer from '../../Assets/Pictures/footer.png';
import logo from '../../Assets/Pictures/logo.svg';
import flogo from '../../Assets/Pictures/footer_logo.png';
import { LuFacebook } from "react-icons/lu";
import { AiOutlineInstagram } from "react-icons/ai";
import { AiOutlineYoutube } from "react-icons/ai";


const Footercomponent = () => {
  return (
    <div className="relative w-full mt-20">
      {/* Footer Background */}
      <img 
        src={footer} 
        alt="Footer Background" 
        className="w-full h-[350px] object-cover" 
      />


      <img src={flogo} alt="" className='absolute right-110 top-10 w-[30%]' />

      <p className='absolute right-100 top-40 text-sm text-center text-white'>At Bubbles Academy, we nurture a lifelong love for swimming
         through fun, safe, and family <br />focused lessons that help children
          grow in skill and confidence.</p>

         <div className='flex absolute justify-center items-center top-55 right-[580px] gap-6 text-3xl text-white'>
  <LuFacebook className="hover:text-orange-500 transition-colors duration-300" />
  <AiOutlineInstagram className="hover:text-orange-500 transition-colors duration-300" />
  <AiOutlineYoutube className="hover:text-orange-500 transition-colors duration-300" />
</div>
<p className='absolute bottom-33 right-125 text-white'>Tel:  +971 12345 898
Email:  info@bubble.com</p>
<p className='bg-blue-900 p-6 text-center text-white'>© Copyright 2025 by Bubbles</p>
    </div>
    
  );
};

export default Footercomponent;


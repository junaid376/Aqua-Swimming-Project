import React from 'react';
import picture from '../../Assets/Pictures/1b.png';
import rec from '../../Assets/Pictures/rec.png';
import img1 from "../../Assets/Pictures/swimming-7878993_1280 1.png";
import img2 from "../../Assets/Pictures/image.png";
import img3 from '../../Assets/Pictures/core.png';

const Aboutcomponent = () => {
  return (
    <div>
    <div className="relative">
      
      {/* Main Image */}
      <img
        src={picture}
        alt=""
        className="w-full h-[65vh] md:h-[80vh] -mt-24 overflow-hidden object-cover"
      />
 <div className='absolute top-1/2 left-16 transform -translate-y-1/2 text-6xl text-white z-40 font-bold'>
          About Us
        </div>

      {/* rec.png Overlay (50% opacity) */}
      <img
        src={rec}
        alt="overlay"
        className="absolute inset-0 w-full h-full object-cover opacity-50 pointer-events-none"
      />

    

    </div>

<div className='px-40 py-20'> 
<h1 className='text-center text-2xl font-bold mb-4 '>Brand Story</h1>
<h1 className= 'text-center text-sm text-gray-700 '>It all began with a simple idea — that every child deserves a safe, joyful, and confidence-building introduction to the water. What started as a small neighborhood swim initiative quickly grew into a mission to make high-quality swim education accessible to families everywhere.

From those early days of teaching in borrowed pools to the creation of dedicated, family-friendly swim centers, Bubbles Academy has always been about more than just swimming lessons. It’s about community, trust, and the shared goal of helping children develop life-long safety skills through the joy of swimming.</h1>
</div>

 <div className="flex w-[100%] h-[500px] mt-20 mb-20 ">
      {/* Left images */}
      <div className="flex w-[50%] h-full gap-6">
        <img src={img1} alt="" className="w-1/2 mb-20 rounded-lg ml-10 hover:shadow-[0_0_20px_5px_rgba(59,130,246,0.5)] transition-shadow duration-300" />
        <img src={img2} alt="" className="w-1/2 rounded-lg hover:shadow-[0_0_20px_5px_rgba(59,130,246,0.5)] transition-shadow duration-300" />

      </div>
 
      <div className=' w-[50%] h-full gap-6 px-20'>
        <h1 className='text-orange-800 text-md font-bold '>Welcome to Bubbles Academy</h1>
        <h1 className='text-4xl font-bold pt-3'>Where Confidence Begins with 
Every Splash</h1>
<h1 className='text-sm pt-3 leading-relaxed text-gray-700'>Bubbles Academy is a modern, family-centered swim school devoted to nurturing confidence, safety, and a lifelong love for the water in children of all ages. With a focus on fun and learning, the academy provides a positive and encouraging environment where children feel comfortable and excited to develop their swimming skills. <br /> <br /> <br /> 

Each lesson at Bubbles Academy is thoughtfully designed to promote both safety and enjoyment, helping children grow at their own pace while building trust and confidence in the water. The instructors combine expertise with care, ensuring every child feels supported and motivated throughout their swimming journey. <br /> <br /> <br />

The new website will capture the warmth, trust, and lively spirit that define the Bubbles Academy experience. It will guide parents effortlessly through program information, class registration, and contact options—creating a user-friendly digital space that reflects the academy’s welcoming and family-oriented approach. <br /> <br /> <br />  </h1> 
      </div>
      </div>



<div className='w-[100%] flex px-10 gap-6'>
  <div className='w-[50%]'>
     <h1 className='font-bold text-blue-800 text-xl pb-5'>Our Mission</h1>
<h1 className='text-sm text-gray-700 leading-relaxed' >Bubbles Academy’s mission is to save lives and build confidence by teaching children everywhere how to become safe, skilled, and joyful swimmers for life. The academy is dedicated to creating a positive and nurturing environment where learning to swim becomes a foundation for confidence, safety, and happiness.</h1>

<h1 className='mt-40 text-3xl font-bold '>Core Values</h1>
<h1 className='text-sm text-gray-700  leading-[2.4] mt-3'>  <span className='text-orange-700 font-bold'>Lift Each Other Up</span> — We celebrate every achievement and support one another with kindness and respect. <br />
 <span className='text-orange-700 font-bold'>Lead with Empathy</span> — We listen first, seek to understand, and care deeply about child we serve. <br />
 <span className='text-orange-700 font-bold'>Grow Together</span> — We value curiosity, learning, and the courage to improve every day. <br />
 <span className='text-orange-700 font-bold'>Grace in Action</span> — We treat mistakes as opportunities to teach, learn, and grow stronger. <br />
 <span className='text-orange-700 font-bold'>People Over Profits</span> — Our greatest investment is in our community, not our bottom line. <br />
 <span className='text-orange-700 font-bold'>Be Bold and Creative </span>— We embrace innovation and looking for better ways to teach and connect. <br />
 <span className='text-orange-700 font-bold'>Encourage in Public, Coach in Private</span> — We build confidence with praise and guide with compassion.</h1>
</div>

<div className='w-[50%] pl-17'>
  <h1 className='font-bold text-blue-800 text-xl pb-5'>Our Vision</h1>
  <h1 className='text-sm text-gray-700 leading-relaxed'>Bubbles Academy envisions a world where every child has access to safe, joyful, and high-quality swim education. The goal is to build confidence, community, and lifelong safety skills through the love of swimming, empowering children to grow stronger, happier, and more resilient both in the pool and in life.</h1>
  <img src={img3} alt=""  className='w-[430px] h-[340px] mt-40 ml-10 rounded-lg shadow-lg object-cover hover:shadow-[0_0_20px_5px_rgba(59,130,246,0.5)] transition-shadow duration-300'/>
</div>
    </div>
    </div>
  );
};

export default Aboutcomponent;

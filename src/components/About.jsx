import React from 'react';
import circleSvg from '../assets/circleicon.svg' 

const About = () => {
  return (
    <div id='about' className="flex overflow-hidden justify-between flex-col items-start pt-8 pb-14 pr-20 pl-6 w-full h-full text-xl xl:text-2xl font-light leading-6 text-black bg-green-100 rounded-3xl ">
      <img loading="lazy" src={circleSvg} alt="" className="object-contain aspect-square w-[38px] mt" />
      {/* <circleSvg></circleSvg> */}
      
      <p className='mt-6'>
        Julia Huang is an innovative AI artist, renowned for blending cutting-edge technology with creative expression. Based in LA, she crafts unique digital art experiences accessible globally.
      </p>
    </div>
  );
};

export default About;

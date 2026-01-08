import React from 'react';
import flowerSvg from '../assets/flowericon.svg'

const Hero = () => {
  return (
    <div className="flex justify-between overflow-hidden flex-col grow px-6 pt-9 pb-20 w-full h-full text-6xl font-bold text-black bg-green-100 rounded-3xl leading-[56px] ">
      <img loading="lazy" src={flowerSvg} alt="" className="object-contain self-end max-w-full aspect-square w-[119px]" />
      <h2 className="mt-20 mr-9 max-md:mt-10 max-md:mr-2.5 max-md:max-w-full max-md:text-4xl max-md:leading-10">
        Artist Redefining{" "}
        <span className="italic font-light">Architecture</span>{" "}
        with AI-Driven Design
      </h2>
    </div>
  );
};

export default Hero;
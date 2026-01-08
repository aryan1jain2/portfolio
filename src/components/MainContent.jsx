import React from 'react';
import Hero from './Hero';
import About from './About';
import Contact from './Contact';
import Projects from './Projects';
import SocialLinks from './SocialLinks';
import Skills from './Skills';

const MainContent = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-12 xl:grid-rows-12 ">
        <div className='my-3 mx-3 xl:col-span-5 xl:row-span-7'>
            <Hero />
        </div>
        <div className='my-3 mx-3 xl:col-span-3 xl:row-span-7'>
            <Skills />
        </div>
        <div className='my-3 mx-3 lg:row-span-3 xl:col-span-4 xl:row-span-10'>
            <Projects />
        </div>
        <div className='my-3 mx-3 xl:col-span-4 xl:row-span-5'>
            <About />
        </div>
        <div className='my-3 mx-3 xl:col-span-4 xl:row-span-5'>
            <Contact />
        </div>
        <div className='my-3 mx-3 xl:col-span-4 xl:row-span-2'>
            <SocialLinks />
        </div>
    </div>
  );
};

export default MainContent;
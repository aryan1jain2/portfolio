import React from 'react';
import ExampleDoc from '/src/assets/Aryan_s_Resume.pdf'


const Header = () => {
  return (
    <header className="flex overflow-hidden flex-col justify-center px-6 py-11 w-full font-light text-black bg-green-100 rounded-3xl">
      <div className="flex flex-wrap gap-10 justify-between items-center">
        <h1 className="self-stretch my-auto text-2xl uppercase">
          <span className="italic">ARYAN</span>{" "}
          <span className="font-medium">JAIN</span>
        </h1>
        <nav className="flex flex-col self-stretch my-auto text-base whitespace-nowrap min-w-[240px] ">
          <ul className="flex gap-10 justify-between items-center">
            <li><a href="#projects" className="self-stretch my-auto">PROJECTS</a></li>
            <li><a href="#about" className="self-stretch my-auto">ABOUT</a></li>
            <li><a href="#contact" className="self-stretch my-auto">CONTACT</a></li>
            <li><a href={ExampleDoc} download="Aryan-s-Resume.pdf" className="self-stretch my-auto">RESUME</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
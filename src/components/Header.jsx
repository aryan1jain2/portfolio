import React from 'react';
import ExampleDoc from '/src/assets/Aryan_s_Resume.pdf';

const Header = () => {
  return (
    <header className="flex overflow-hidden flex-col justify-center box h-full bg-neutral-900 text-white rounded-2xl">
      <div className="flex flex-wrap gap-10 justify-between items-center">
        <h1 className="self-stretch my-auto text-2xl uppercase tracking-wide">
          <span className="italic font-light text-emerald-400">Aryan</span>{' '}
          <span className="font-semibold">Jain</span>
        </h1>
        <nav className="flex flex-col self-stretch my-auto text-sm whitespace-nowrap min-w-[240px]">
          <ul className="flex gap-8 justify-between items-center">
            <li><a href="#projects" className="text-neutral-400 hover:text-white transition-colors uppercase tracking-widest">Projects</a></li>
            <li><a href="#about"    className="text-neutral-400 hover:text-white transition-colors uppercase tracking-widest">About</a></li>
            <li><a href="#contact"  className="text-neutral-400 hover:text-white transition-colors uppercase tracking-widest">Contact</a></li>
            <li>
              <a
                href={ExampleDoc}
                download="Aryan-Jain-Resume.pdf"
                className="px-4 py-1.5 rounded-full border border-emerald-500 text-emerald-400 hover:bg-emerald-500 hover:text-white transition-all uppercase tracking-widest"
              >
                Resume
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;

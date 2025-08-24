import React, { useState } from "react";

// todo: finalise the navbar content and design
//todo: add responsive design for mobile view
// todo: add animations for menu toggle

//todo: regenrate logo for gmp

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);


  return (
    <>
    <header className="bg-[var(--color-primary)] text-[var(--color-white)] shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-5 flex justify-between items-center">
        {/* Brand */}
        <div className="text-xl font-bold tracking-wide">
          GMP
        </div>

        {/* Hamburger Menu */}
        <button
          className="md:hidden focus:outline-none"
          onClick={() => setIsOpen(!isOpen) }
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 8h16M4 16h16"
              />
            )}
          </svg>
        </button>

        {/* Menu */}
        <nav
          className={`${
            isOpen ? "hidden" : "hidden"
          } md:flex 
            absolute md:static top-full left-0 w-full md:w-auto
            text-center bg-[var(--color-primary)] md:bg-transparent
            md:items-center z-50 transition-all duration-1000`}
        >
          <a href="#home" className="block py-2 px-4 md:py-0 hover:underline">
            Home
          </a>
          <a href="#projects" className="block py-2 px-4 md:py-0 hover:underline">
            Projects
          </a>
          <a href="#contact" className="block py-2 px-4 md:py-0 hover:underline">
            Contact
          </a>
        </nav>
      </div>
    </header>
    {isOpen && <div className={` ${isOpen ? "block" : "hidden"} md:flex md:flex-col md:items-center md:gap-5 bg-[var(--color-primary)] md:bg-transparent`}>
       <a href="#home" className="block py-2 px-4 md:py-0 hover:underline">
            Home
          </a>
          <a href="#projects" className="block py-2 px-4 md:py-0 hover:underline">
            Projects
          </a>
          <a href="#contact" className="block py-2 px-4 md:py-0 hover:underline">
            Contact
          </a>
    </div>}
    </>
  );
};

export default Navbar;
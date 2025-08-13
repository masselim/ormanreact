import React from 'react'
import { useState, useEffect } from 'react';
import { Link, Outlet } from 'react-router-dom';

export const Navmain = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Toggle menu function
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  // Close menu when clicking on a link
  const closeMenu = () => {
    setIsOpen(false);
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      const navElement = document.querySelector('.navmain');
      const menuElement = document.querySelector('.mobile-menu');
      
      if (navElement && menuElement && 
          !navElement.contains(event.target) && 
          !menuElement.contains(event.target)) {
        closeMenu();
      }
    };

    // Add scroll effect
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isOpen]);

  return (
    <>
      <nav className={`navmain flex items-center justify-between pl-4 pr-30 py-4 w-full z-50 transition-all 'bg-gray-100 shadow-md' : 'bg-transparent' ${isScrolled ? 'bg-gray-100 shadow-md' : 'bg-transparent'}`}>
        <div className="navmain__logo">
          <a href="/" className="navmain__link">  
            <img src="../src/assets/orman.png" alt="Logo" className="navmain__image h-10" />
          </a>
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden md:block">
          <ul className="navmain__list flex space-x-6">
            <li className="navmain__item">
              <Link to="/" className="navmain__link hover:font-bold focus:underline focus:font-normal focus:color-green-700">Home</Link>  
            </li>
            <li className="navmain__item">
              <Link to="/About" className="navmain__link hover:font-bold">About</Link>
            </li> 
            <li className="navmain__item group relative">
              <Link to="/Activities" className="navmain__link hover:font-bold transition-shadow">Activities of Orman</Link>
              <ul className="absolute hidden z-50 group-hover:block bg-white shadow-lg rounded-md p-2 min-w-[200px]">
                <li>
                  <Link 
                    to="/Activities" 
                    className="navmain__link block py-2 px-4 hover:font-bold text-black hover:bg-gray-100 rounded" 
                    onClick={closeMenu}
                  >
                    Activities
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/services/volunteering" 
                    className="navmain__link block py-2 px-4 hover:font-bold text-black hover:bg-gray-100 rounded" 
                    onClick={closeMenu}
                  >
                    Volunteering
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/services/education" 
                    className="navmain__link block py-2 px-4 hover:font-bold text-black hover:bg-gray-100 rounded" 
                    onClick={closeMenu}
                  >
                    Education
                  </Link>
                </li>         
              </ul>
            </li>
            <li className="navmain__item">
              <Link to="#contact" className="navmain__link hover:font-bold">Contact</Link>
            </li>
          </ul>
        </div>
        
        {/* Mobile Hamburger Button */}
        <button 
          className="md:hidden focus:outline-none z-50"
          onClick={toggleMenu}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          <div className="w-4 flex flex-col space-y-1.5">
            <span className={`h-0.5 w-full bg-black transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`h-0.5 w-full bg-black transition-all duration-300 ${isOpen ? 'opacity-0' : 'opacity-100'}`}></span>
            <span className={`h-0.5 w-full bg-black transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </div>
        </button>
      </nav>
      
      {/* Mobile Menu */}
      <div 
        className={`mobile-menu fixed top-10 right-1 w-fit h-fit bg-black/40 rounded-lg backdrop-blur-sm z-40 transition-all duration-300 ease-in-out transform ${isOpen ? 'translate-y-1 opacity-100' : '-translate-y-full opacity-0'}`}
        style={{ paddingTop: '2rem' }}
      >
        <ul className="flex flex-col px-8 pt-0">
          <li className="navmain__item">
            <Link 
              to="/" 
              className="navmain__link block py-2 text-xl hover:font-bold  text-white hover:text-gray-200 hover:bg-transparent" 
              onClick={closeMenu}
            >
              Home
            </Link>  
          </li>
          <li className="navmain__item">
            <Link 
              to="/About" 
              className="navmain__link block py-2 text-xl hover:font-bold text-white hover:text-gray-200 hover:bg-transparent" 
              onClick={closeMenu}
            >
              About
            </Link>
          </li> 
          <li className="navmain__item">
            <Link 
              to="/Activities" 
              className="navmain__link block py-2 text-xl hover:font-bold text-white hover:text-gray-200 hover:bg-transparent" 
              onClick={closeMenu}
            >
              Activities of Orman
            </Link>
            <ul className="pl-4">
              <li>
                <Link 
                  to="/services/activities" 
                  className="navmain__link block py-2 text-lg hover:font-bold text-white hover:text-gray-200 hover:bg-transparent" 
                  onClick={closeMenu}
                >
                  Activities
                </Link>
              </li>
              <li>
                <Link 
                  to="/services/volunteering" 
                  className="navmain__link block py-2 text-lg hover:font-bold text-white hover:text-gray-200 hover:bg-transparent" 
                  onClick={closeMenu}
                >
                  Volunteering
                </Link>
              </li>
              <li>
                <Link 
                  to="/services/education" 
                  className="navmain__link block py-2 text-lg hover:font-bold text-white hover:text-gray-200 hover:bg-transparent" 
                  onClick={closeMenu}
                >
                  Education
                </Link>
              </li>         
            </ul>
          </li>
          <li className="navmain__item">
            <Link 
              to="/Activities" 
              className="navmain__link block py-2 text-xl hover:font-bold text-white hover:text-gray-200 hover:bg-transparent" 
              onClick={closeMenu}
            >
              Contact
            </Link>
          </li>
        </ul>
      </div>
      
      {/* Content */}
      <div className="pt-0">
        <Outlet />
      </div>
    </>
  )
}
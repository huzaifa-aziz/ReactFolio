import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin } from "react-icons/fa"; // Icons

import { styles } from "../styles";
import { navLinks } from "../constants";
import { logo, menu, close } from "../assets";

const Navbar = () => {
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setScrolled(scrollTop > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`${
        styles.paddingX
      } w-full flex items-center py-5 fixed top-0 z-20 ${
        scrolled ? "bg-primary" : "bg-transparent"
      }`}
    >
      <div className='w-full flex justify-between items-center max-w-7xl mx-auto'>
        <Link
          to='/'
          className='flex items-center gap-2'
          onClick={() => {
            setActive("");
            window.scrollTo(0, 0);
          }}
        >
          <p className='text-white text-[18px] font-bold cursor-pointer flex'>
            Huzaifa Aziz
          </p>
        </Link>

        {/* Desktop Nav Links */}
        <ul className='list-none hidden sm:flex flex-row gap-10'>
          {navLinks.map((nav) => (
            <li
              key={nav.id}
              className={`${
                active === nav.title ? "text-white" : "text-secondary"
              } hover:text-white text-[18px] font-medium cursor-pointer`}
              onClick={() => setActive(nav.title)}
            >
              <a href={`#${nav.id}`}>{nav.title}</a>
            </li>
          ))}
        </ul>

        {/* Desktop Icons */}
        <div className='hidden sm:flex items-center gap-4 ml-6'>
          <a
            href='https://github.com/huzaifa-aziz' // Replace this
            target='_blank'
            rel='noopener noreferrer'
            className='text-white text-[20px] hover:text-gray-400 transition'
          >
            <FaGithub />
          </a>
          <a
            href='https://www.linkedin.com/in/huzaifa-aziz-32245a389/' // Replace this
            target='_blank'
            rel='noopener noreferrer'
            className='text-white text-[20px] hover:text-gray-400 transition'
          >
            <FaLinkedin />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className='sm:hidden flex flex-1 justify-end items-center'>
          <img
            src={toggle ? close : menu}
            alt='menu'
            className='w-[28px] h-[28px] object-contain'
            onClick={() => setToggle(!toggle)}
          />

          {/* Mobile Dropdown */}
          <div
            className={`${
              !toggle ? "hidden" : "flex"
            } p-6 black-gradient absolute top-20 right-0 mx-4 my-2 min-w-[140px] z-10 rounded-xl`}
          >
            <ul className='list-none flex justify-end items-start flex-1 flex-col gap-4'>
              {navLinks.map((nav) => (
                <li
                  key={nav.id}
                  className={`font-poppins font-medium cursor-pointer text-[16px] ${
                    active === nav.title ? "text-white" : "text-secondary"
                  }`}
                  onClick={() => {
                    setToggle(!toggle);
                    setActive(nav.title);
                  }}
                >
                  <a href={`#${nav.id}`}>{nav.title}</a>
                </li>
              ))}

              {/* Mobile Icons */}
              <div className='flex flex-row gap-4 mt-4'>
                <a
                  href='https://github.com/your-github' // Replace this
                  target='_blank'
                  rel='noopener noreferrer'
                  className='text-white text-[18px]'
                >
                  <FaGithub />
                </a>
                <a
                  href='https://linkedin.com/in/your-linkedin' // Replace this
                  target='_blank'
                  rel='noopener noreferrer'
                  className='text-white text-[18px]'
                >
                  <FaLinkedin />
                </a>
              </div>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

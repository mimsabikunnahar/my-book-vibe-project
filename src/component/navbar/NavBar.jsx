import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const NavBar = () => {
  const [active, setActive] = useState("home");
  return (
    <nav className='bg-base-100 shadow-sm'>
           <div className="navbar container mx-auto ">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
              <li className='my-2'>
                <NavLink onClick={() => setActive("home")}
                  className={`${active === "home" ? "badge border-2 border-[#23BE0A] text-[#23BE0A]" :
                    "badge badge-ghost"
                    }`}>Home</NavLink>
            </li>
        
                <li className='my-2'>
                  <NavLink onClick={() => setActive("list")}
                    className={`${active === "list" ? "badge border-2 border-[#23BE0A] text-[#23BE0A]" :
                      "badge badge-ghost"
                      }`}
                    to="/books">Listed Books</NavLink>
                </li>
              <li className='my-2'>
                <NavLink to="/charts" onClick={() => setActive("page")}
                  className={`${active === "page" ? "badge border-2 border-[#23BE0A] text-[#23BE0A]" :
                    "badge badge-ghost"
                    }`}
                  >Pages to Read</NavLink>
              </li>
      </ul>
    </div>
    <a className="btn btn-ghost text-xl">Book Vibe</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1 ">
            <li className='mx-3'>
              <NavLink onClick={() => setActive("home")}
                className={`${active === "home" ? "badge border-2 border-[#23BE0A] text-[#23BE0A]" :
              "badge badge-ghost"
              }`}>Home</NavLink>
          </li>
            <li className='mx-3'>
              <NavLink onClick={() => setActive("list")}
                className={`${active === "list" ? "badge border-2 border-[#23BE0A] text-[#23BE0A]" :
                  "badge badge-ghost"
                  }`}
                to="/books">Listed Books</NavLink>
            </li>
            <li className='mx-3'>
              <NavLink to="/charts" onClick={() => setActive("page")}
                className={`${active === "page" ? "badge border-2 border-[#23BE0A] text-[#23BE0A]" :
                  "badge badge-ghost"
                  }`}
                >Pages to Read</NavLink>
            </li>
    </ul>
  </div>
  <div className="navbar-end flex gap-2">
    <a className="btn bg-[#23BE0A] text-white">Sign In</a>
    <a className="btn bg-[#59C6D2] text-white">Sign Up</a>
  </div>
</div>
   </nav>
  );
};

export default NavBar;
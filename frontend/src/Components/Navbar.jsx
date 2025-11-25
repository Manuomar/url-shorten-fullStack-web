import React, { useState, useEffect, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { LoginContext } from '../Context/LoginContext';

function Navbar() {
  const { islogin, setislogin } = useContext(LoginContext);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) setislogin(true);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setislogin(false);
    navigate('/');
  };

  const handlebutton = () => {
    navigate('/login');
  };

  return (
    <>
      <nav className="bg-gray-900 text-white fixed w-full z-20 top-0 start-0 border-b border-default">
        <div className="flex flex-wrap items-center justify-between mx-auto p-4">

          <a href="/" className="flex items-center space-x-3 rtl:space-x-reverse">
            <span className="self-center text-xl text-heading font-semibold whitespace-nowrap">URL Shortner</span>
          </a>

<div className="items-center justify-between hidden w-full md:flex md:w-auto md:order-1" id="navbar-sticky">
   <ul className="flex flex-col p-4 md:p-0 mt-4 font-medium border border-default rounded-base bg-neutral-secondary-soft md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-neutral-primary">
     <li> <a href="/" className="block py-2 px-3 text-white bg-brand rounded-sm md:bg-transparent md:text-fg-brand md:p-0" aria-current="page">Home</a> 
     </li> 
     <li> <a href="/stats" className="block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent">Stats</a>
      </li> <li> <a href="/getall" className="block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent">All urls</a> 
      </li> </ul> </div>




          <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
            {islogin ? (
              <button onClick={handleLogout} className="bg-amber-700 text-white px-3 py-2 rounded-2xl">
                Logout
              </button>
            ) : (
              <button onClick={handlebutton} className="bg-amber-700 text-white px-3 py-2 rounded-2xl">
                Login
              </button>
            )}
          </div>

        </div>
      </nav>
    </>
  );
}

export default Navbar;

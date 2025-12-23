import React, { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";

const Header = () => {
  const [hamopen, setHamOpen] = useState(false);
  const hamclick = () => {
    setHamOpen(!hamopen);
    console.log("clicked");
  };
  return (
    <div className=" bg-green-800 ">
      <nav className="flex justify-between items-center px-5 py-4 text-white   sticky top-0 z-50 ">
        <div>
          <h1>logo</h1>
        </div>
        <div
          className={`flex flex-col gap-5 absolute top-20 left-0 bg-green-800 w-full p-5 
  md:static md:flex md:flex-row md:gap-7 md:p-0 md:bg-transparent  md:justify-center
  ${hamopen ? "block" : "hidden"} md:block`}
        >
          <button className=" hover:bg-green-600 px-5 rounded-md">Home</button>
          <button className=" hover:bg-green-600 px-5 rounded-md">
            Browsing
          </button>
          <button className=" hover:bg-green-600 px-5 rounded-md">
            Contact
          </button>
        </div>
        <div className="flex gap-5">
          <button className="hover:bg-green-600 px-5 rounded-md">Log In</button>
          <button className=" hover:bg-green-600 px-5 rounded-md">
            Register
          </button>
        </div>
        <div className="md:hidden hover:bg-green-600 px-4 py-1 rounded-md">
          <button onClick={hamclick}>
            <GiHamburgerMenu />
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Header;

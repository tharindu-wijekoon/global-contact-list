// src/components/Header.jsx
import React from "react";
import logo from "../assets/Blue-Logo.png"; // Ensure you have the logo image in the specified path

const Header = () => {
  return (
    <header className="bg-white  p-4 text-center flex justify-between items-center shadow-md ">
      <div className="">
        <h1 className="text-gray-900 font-bold text-2xl">AIESEC</h1>
        <p className="text-gray-600 font-semibold"> Global Contact List</p>
      </div>
      <div className="font-bold">
        by <span className="text-blue-500">aiesec</span>,for{" "}
        <span className="text-white bg-blue-500 ">aiesec.</span>{" "}
      </div>
      <div>
        <img src={logo} alt="aiesec logo" className="w-40" />
      </div>
    </header>
  );
};

export default Header;

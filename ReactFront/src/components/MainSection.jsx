// src/components/MainSection.jsx
import React from "react";
import TeamGrid from "./TeamGrid";

import FilterBar from "./FilterBar";

const MainSection = () => {
  return (
    <section className="flex-1 justify-center m-10 w-full mx-auto">
      <div className="text-3xl font-semibold mb-6 text-center text-gray-500">
        Find and connect with <span className="text-blue-500">AIESEC</span>{" "}
        <br /> members worldwide
      </div>{" "}
      <div className="mx-auto flex justify-center">
        <FilterBar />
      </div>
      <h2 className="text-xl ml-10 font-semibold text-[#323743] flex items-center">
        GLOBAL IN HOUSE DEVELOPMENT TEAM
        {/* Use standard Tailwind classes for padding, margin, color, and size */}
        <span className="ml-3 text-white bg-blue-500 px-3 py-0.5 text-sm rounded-full">
          19
        </span>
      </h2>
      {/* Team Grid Component */}
      <div className="mt-6">
        {/* Import and use the TeamGrid component here */}
        <TeamGrid />
      </div>
      <button className="bg-black font-bold text-white text-center  px-7 py-3 rounded-lg w-fit flex mx-auto my-4 cursor-pointer">
        Show More
      </button>
      <div className="flex justify-end w-full">
        <button
          className=" bg-black 
    font-medium 
    text-lg 
    text-white 
    text-center 
    /* Make width and height equal for a perfect circle */
    w-10 h-10                       /* Example: Fixed width and height */
    
    /* Center the '?' inside the circle */
    flex items-center justify-center 
    
    /* Apply full border-radius for a circle */
    rounded-full                    /* Changed from rounded-3xl to rounded-full */
    
    /* Remove unnecessary horizontal padding, use equal vertical padding */
    p-0                             /* Remove existing padding */
    
    my-4 
    cursor-pointer "
        >
          ?
        </button>
      </div>
    </section>
  );
};

export default MainSection;

import React from "react";
import { MdArrowOutward } from "react-icons/md";

const Sidebar = () => {
  return (
    <aside className="w-64 bg-white p-6  shadow-xl flex-shrink-0 min-h-screen">
      <h3 className="text-2xl font-semibold mb-4 text-gray-500 text-center">
        <span className="text-blue-500">Frequently</span> <br />
        Contacted
      </h3>
      <ul className="space-y-3">
        <li>
          <div className="bg-blue-500 rounded-lg p-0.5 mt-1.5 transition-colors duration-200 hover:bg-blue-200">
            <a
              href="#"
              // 1. USE FLEXBOX: Make the link container a flex container.
              // 2. ITEMS-CENTER: Vertically align the text and icon.
              // 3. JUSTIFY-CENTER: Center the content horizontally within the button.
              // 4. TEXT-WHITE/HOVER: Set default text color to white.
              // 5. ICON COLOR FIX: Use text-inherit to ensure the text (and icon) inherit
              //    the color specified on the <a> tag (white, then blue on hover).
              className="
      block 
      p-3 
      rounded-lg 
      text-white 
      font-semibold 
      hover:text-blue-500 
      transition-colors 
      duration-200
      flex 
      items-center 
      justify-center 
      space-x-1.5 
    "
            >
              <MdArrowOutward className="w-5 h-5" />
              <span>AIESEC International</span>
              {/* 6. ICON PLACEMENT: Moved inside the <a> tag. */}
              {/* 7. ICON STYLING: Removed external text-white, relies on parent text-color. */}
            </a>
          </div>
        </li>
        <li>
          <div className="bg-blue-500 rounded-lg p-0.5 mt-1.5 transition-colors duration-200 hover:bg-blue-200">
            <a
              href="#"
              // 1. USE FLEXBOX: Make the link container a flex container.
              // 2. ITEMS-CENTER: Vertically align the text and icon.
              // 3. JUSTIFY-CENTER: Center the content horizontally within the button.
              // 4. TEXT-WHITE/HOVER: Set default text color to white.
              // 5. ICON COLOR FIX: Use text-inherit to ensure the text (and icon) inherit
              //    the color specified on the <a> tag (white, then blue on hover).
              className="
      block 
      p-3 
      rounded-lg 
      text-white 
      font-semibold 
      hover:text-blue-500 
      transition-colors 
      duration-200
      flex 
      items-center 
      justify-center 
      space-x-1.5 
    "
            >
              {" "}
              <MdArrowOutward className="w-5 h-5" />
              <span>GID</span>
              {/* 6. ICON PLACEMENT: Moved inside the <a> tag. */}
              {/* 7. ICON STYLING: Removed external text-white, relies on parent text-color. */}
            </a>
          </div>
        </li>
        <li>
          <div className="bg-blue-500 rounded-lg p-0.5 mt-1.5 transition-colors duration-200 hover:bg-blue-200">
            <a
              href="#"
              // 1. USE FLEXBOX: Make the link container a flex container.
              // 2. ITEMS-CENTER: Vertically align the text and icon.
              // 3. JUSTIFY-CENTER: Center the content horizontally within the button.
              // 4. TEXT-WHITE/HOVER: Set default text color to white.
              // 5. ICON COLOR FIX: Use text-inherit to ensure the text (and icon) inherit
              //    the color specified on the <a> tag (white, then blue on hover).
              className="
      block 
      p-3 
      rounded-lg 
      text-white 
      font-semibold 
      hover:text-blue-500 
      transition-colors 
      duration-200
      flex 
      items-center 
      justify-center 
      space-x-1.5 
    "
            >
              {" "}
              <MdArrowOutward className="w-5 h-5" />
              <span>ICB</span>
              {/* 6. ICON PLACEMENT: Moved inside the <a> tag. */}
              {/* 7. ICON STYLING: Removed external text-white, relies on parent text-color. */}
            </a>
          </div>
        </li>
      </ul>
    </aside>
  );
};

export default Sidebar;

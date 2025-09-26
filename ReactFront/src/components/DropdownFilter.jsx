// DropdownFilter.jsx

import React from "react";

/**
 * A reusable component for a labelled dropdown selection.
 * @param {object} props
 * @param {string} props.label - The text label for the dropdown (e.g., 'Term', 'Region').
 * @param {string} props.placeholder - The default text to display in the dropdown (e.g., 'Current Term', 'Select Role').
 * @param {string[]} props.options - Array of strings for the dropdown options.
 * @param {string} props.value - The currently selected value.
 * @param {(e: React.ChangeEvent<HTMLSelectElement>) => void} props.onChange - Handler for selection changes.
 */
const DropdownFilter = ({ label, placeholder, options, value, onChange }) => {
  return (
    <div className="flex flex-col  px-2 w-[250px] ">
      {/* Label/Header */}
      <label
        className="text-sm font-semibold text-gray-700 mb-1"
        htmlFor={`select-${label}`}
      >
        {label}
      </label>

      {/* Styled Dropdown Input */}
      <div className="relative">
        <select
          id={`select-${label}`}
          value={value}
          onChange={onChange}
          className="
            appearance-none
            w-[250px]
            py-1
            px-4
            text-base
            text-gray-500
            bg-gray-100                 /* Light gray background */
            border border-gray-200      /* Subtle border */
            rounded-xs                  /* Rounded corners */

            focus:outline-none
            focus:border-blue-500
            focus:ring-1
            focus:ring-blue-500
            cursor-pointer
          "
        >
          {/* Default/Placeholder Option */}
          <option value="" disabled>
            {placeholder}
          </option>

          {/* Options */}
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>

        {/* Custom Down Arrow Icon (to match the image's clean look) */}
        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
          <svg
            className="w-4 h-4 text-gray-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 9l-7 7-7-7"
            ></path>
          </svg>
        </div>
      </div>
    </div>
  );
};

export default DropdownFilter;

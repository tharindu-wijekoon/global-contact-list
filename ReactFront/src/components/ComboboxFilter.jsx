// ComboboxFilter.jsx

import React, { useState, useMemo, useRef, useEffect } from "react";

/**
 * A reusable component for a labelled Combobox (Searchable Dropdown).
 * @param {object} props
 * @param {string} props.label - The text label for the combobox (e.g., 'Entity', 'Role').
 * @param {string} props.placeholder - The default text to display in the input.
 * @param {string[]} props.options - Full array of strings for all possible selections.
 * @param {string} props.value - The currently selected/typed value (controlled state).
 * @param {(val: string) => void} props.onChange - Handler for selection/input changes.
 */
const ComboboxFilter = ({ label, placeholder, options, value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const comboboxRef = useRef(null);

  // Filter options based on the current input value
  const filteredOptions = useMemo(() => {
    if (!value) return options;
    const lowerValue = value.toLowerCase();
    return options.filter((option) =>
      option.toLowerCase().includes(lowerValue)
    );
  }, [value, options]);

  // Handle outside clicks to close the dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (comboboxRef.current && !comboboxRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [comboboxRef]);

  // Handle selecting an option from the list
  const handleSelect = (option) => {
    onChange(option);
    setIsOpen(false);
  };

  return (
    <div
      className="flex flex-col sm:w-[150px] md:w-[200px] w-[250px] lg:w-[250px]  px-2"
      ref={comboboxRef}
    >
      {/* Label */}
      <label
        className="text-sm  font-semibold text-gray-700 mb-1"
        htmlFor={`combobox-${label}`}
      >
        {label}
      </label>

      <div className="relative">
        {/* Input Field (where the user types) */}
        <input
          id={`combobox-${label}`}
          type="text"
          value={value}
          onChange={(e) => {
            onChange(e.target.value);
            setIsOpen(true); // Open dropdown when user types
          }}
          onFocus={() => setIsOpen(true)}
          placeholder={placeholder}
          className="
            w-full
            py-1
            pr-10                 /* Space for the icon */
            pl-4
            text-base
            text-gray-500
            bg-gray-100            /* Light gray background */
            border border-gray-200 
            rounded-xs             
                        
            focus:outline-none
            focus:border-blue-500
            focus:ring-1
            focus:ring-blue-500
            sm:text-sm
          "
        />

        {/* Arrow/Chevron Icon */}
        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
          <svg
            className={`w-4 h-4 text-gray-500 transition-transform ${
              isOpen ? "transform rotate-180" : ""
            }`}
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

        {/* Dropdown List */}
        {isOpen && filteredOptions.length > 0 && (
          <ul
            className="
              absolute z-10 
              w-full 
              mt-1 
              bg-white 
              border border-gray-300 
              rounded-md 
              shadow-lg 
              max-h-60 
              overflow-y-auto
            "
          >
            {filteredOptions.map((option, index) => (
              <li
                key={index}
                onClick={() => handleSelect(option)}
                className="
                  px-4 py-2 
                  text-gray-900 
                  cursor-pointer 
                  hover:bg-blue-500 
                  hover:text-white
                  transition-colors
                "
                // Highlight if the option exactly matches the current input
                style={{
                  backgroundColor: value === option ? "#E0F2FE" : "", // bg-blue-50
                  color: value === option ? "#1E40AF" : "", // text-blue-800
                }}
              >
                {option}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default ComboboxFilter;

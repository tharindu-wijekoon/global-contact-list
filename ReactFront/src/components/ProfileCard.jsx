// ProfileCard.jsx

import React from "react";
import { FaCopy } from "react-icons/fa";

/**
 * Reusable component for displaying a team member's profile card.
 * @param {object} props
 * @param {string} props.initials - Initials for the avatar (e.g., 'AR').
 * @param {string} props.name - The member's full name (e.g., 'Minol Jayakody').
 * @param {string} props.roleTitle - The primary role title (e.g., 'AIVP', 'President').
 * @param {string} props.department - The department or secondary role (e.g., 'Organizational Development').
 * @param {string} props.email - The contact email address.
 * @param {string} props.username - The social or internal username (e.g., '@anarodriguez').
 * @param {number} props.year - The year/term identifier (e.g., 2025).
 */
const ProfileCard = ({
  initials,
  name,
  roleTitle,
  department,
  email,
  username,
  year,
}) => {
  return (
    <div
      className="
      bg-white 
      p-4 
      rounded-lg 
      border border-gray-100 
      shadow-md 
      transition-shadow 
      hover:shadow-lg
    "
    >
      {/* Top Section: Avatar, Name, Role, Year Badge */}
      <div className="flex justify-between items-start mb-3">
        {/* Left: Avatar and Role Info */}
        <div className="flex items-start">
          {/* Avatar (Blue Circle with Initials) */}
          <div
            className="
            w-10 h-10 
            flex items-center justify-center 
            rounded-full 
            bg-blue-500 
            text-white 
            font-bold 
            text-sm 
            mr-3
          "
          >
            {initials}
          </div>

          {/* Name and Role Titles */}
          <div>
            <p className="text-gray-900 font-semibold text-base leading-tight">
              {name}
            </p>
            <p className="text-gray-700 text-sm leading-tight mt-0.5">
              {roleTitle}
            </p>
            <p className="text-gray-500 text-xs leading-tight">{department}</p>
          </div>
        </div>

        {/* Right: Year and Type Badges */}
        <div className="flex flex-col items-end space-y-1">
          {/* AI Badge (Top Right) */}
          <span
            className="
            text-xs 
            font-medium 
            text-blue-600 
            bg-blue-100 
            px-2 py-0.5 
            rounded-full
          "
          >
            AI
          </span>

          {/* Year Badge */}
          <span className="text-xs text-gray-500 font-medium">{year}</span>
        </div>
      </div>

      {/* Divider (Optional, to match visual spacing) */}
      <hr className="border-gray-100 mb-3" />

      {/* Bottom Section: Contact Links */}
      <div className="flex flex-col space-y-2">
        {/* Email Link */}
        <div className="flex justify-between items-center text-gray-600">
          <a
            href={`mailto:${email}`}
            className="flex items-center text-sm hover:text-blue-600"
          >
            {/* Email Icon */}
            <svg
              className="w-4 h-4 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              ></path>
            </svg>
            <span className="truncate">{email}</span>
          </a>

          {/* Copy Icon (Email) */}
          <button className="text-gray-400 hover:text-gray-700 p-1">
            <FaCopy />
          </button>
        </div>

        {/* Username Link */}
        <div className="flex justify-between items-center text-gray-600">
          <a href="#" className="flex items-center text-sm hover:text-blue-600">
            {/* Chat Icon */}
            <svg
              className="w-4 h-4 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 4v-4z"
              ></path>
            </svg>
            <span className="font-medium text-blue-500">{username}</span>
          </a>

          {/* Copy Icon (Username) */}
          <button className="text-gray-400 hover:text-gray-700 p-1">
            <FaCopy />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;

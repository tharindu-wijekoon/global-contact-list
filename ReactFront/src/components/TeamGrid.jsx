// TeamGrid.jsx

import React from "react";
import ProfileCard from "./ProfileCard";

const dummyData = [
  {
    initials: "AR",
    name: "Arfan Nazar",
    roleTitle: "President",
    department: "",
    email: "ana.rodriguez@aiesec.org",
    username: "@anarodriguez",
    year: 2025,
  },
  {
    initials: "AR",
    name: "Minol Jayakody",
    roleTitle: "AIVP",
    department: "Organizational Development",
    email: "ana.rodriguez@aiesec.org",
    username: "@anarodriguez",
    year: 2025,
  },
  {
    initials: "AR",
    name: "Minol Jayakody",
    roleTitle: "AIVP",
    department: "Organizational Development",
    email: "ana.rodriguez@aiesec.org",
    username: "@anarodriguez",
    year: 2025,
  },
  {
    initials: "AR",
    name: "Minol Jayakody",
    roleTitle: "AIVP",
    department: "Organizational Development",
    email: "ana.rodriguez@aiesec.org",
    username: "@anarodriguez",
    year: 2025,
  },
  {
    initials: "AR",
    name: "Minol Jayakody",
    roleTitle: "AIVP",
    department: "Organizational Development",
    email: "ana.rodriguez@aiesec.org",
    username: "@anarodriguez",
    year: 2025,
  },
  {
    initials: "AR",
    name: "Minol Jayakody",
    roleTitle: "AIVP",
    department: "Organizational Development",
    email: "ana.rodriguez@aiesec.org",
    username: "@anarodriguez",
    year: 2025,
  },
  {
    initials: "AR",
    name: "Minol Jayakody",
    roleTitle: "AIVP",
    department: "Organizational Development",
    email: "ana.rodriguez@aiesec.org",
    username: "@anarodriguez",
    year: 2025,
  },
  {
    initials: "AR",
    name: "Minol Jayakody",
    roleTitle: "AIVP",
    department: "Organizational Development",
    email: "ana.rodriguez@aiesec.org",
    username: "@anarodriguez",
    year: 2025,
  },
  // Add more data to test the layout
];

const TeamGrid = () => {
  return (
    <div className="p-4 bg-gray-50 min-h-screen">
      {/* Responsive Grid Container */}
      <div
        className="
        grid 
        grid-cols-1                /* Default: 1 column on small screens */
        sm:grid-cols-2             /* Small screens: 2 columns */
        lg:grid-cols-3             /* Large screens: 3 columns (matching your image) */
        gap-6                      /* Standard spacing between cards */
        max-w-7xl                  /* Optional: Limit max width for better reading */
        mx-auto
      "
      >
        {dummyData.map((member, index) => (
          <ProfileCard key={index} {...member} />
        ))}
      </div>
    </div>
  );
};

export default TeamGrid;

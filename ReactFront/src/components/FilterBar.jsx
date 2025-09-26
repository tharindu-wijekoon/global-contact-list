// FilterBar.jsx - Optimized for Responsiveness

import React, { useState } from "react";
import DropdownFilter from "./DropdownFilter"; // Assuming this is now using w-full
import ComboboxFilter from "./ComboboxFilter"; // Assuming this is now using w-full

const FilterBar = () => {
  // State to manage the selections (defaulting some for initial look)
  const [filters, setFilters] = useState({
    term: "Current Term",
    region: "International",
    team: "GID",
    role: "",
    entity: "",
  });

  // Handler for all filter changes (works for both simple select and combobox)
  const handleFilterChange = (name) => (value) => {
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Dummy data for options
  const termOptions = ["Current Term", "Next Term", "Previous Term"];
  const regionOptions = ["International", "Domestic", "Europe", "Asia"];
  const teamOptions = ["GID", "FIN", "HR", "ENG", "MKTG", "DEV-OPS", "SALES"];
  const roleOptions = [
    "Manager",
    "Developer",
    "Analyst",
    "Associate",
    "Director",
    "VP",
  ];
  const entityOptions = [
    "Entity A",
    "Entity B",
    "Entity C",
    "Head Office Co",
    "Subsidiary LTD",
    "Asia Regional",
  ];

  return (
    // MAX-WIDTH: Ensures the bar doesn't stretch too wide on huge screens.
    // MX-AUTO: Centers the bar.
    <div className="p-4 sm:p-8 max-w-6xl mx-auto">
      {/* First Row: Term and Region 
        - Default (mobile): 1 column (grid-cols-1)
        - Medium screens (md:): 2 columns (md:grid-cols-2)
        - GAP FIX: Using standard gap-x-6 for horizontal spacing.
      */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-50 gap-y-6 mb-6 lg:gap-1">
        <DropdownFilter
          label="Term"
          placeholder="Current Term"
          options={termOptions}
          value={filters.term}
          onChange={(e) => handleFilterChange("term")(e.target.value)}
        />
        <DropdownFilter
          label="Region"
          placeholder="International"
          options={regionOptions}
          value={filters.region}
          onChange={(e) => handleFilterChange("region")(e.target.value)}
        />
      </div>

      {/* Second Row: Team, Role, and Entity 
        - Default (mobile): 1 column (grid-cols-1)
        - Medium screens (md:): 3 columns (md:grid-cols-3)
        - GAP FIX: Using standard gap-x-6 for horizontal spacing.
      */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-x-50 gap-y-6">
        <ComboboxFilter
          label="Team"
          placeholder="GID"
          options={teamOptions}
          value={filters.team}
          onChange={handleFilterChange("team")}
        />
        <ComboboxFilter
          label="Role"
          placeholder="Select Role"
          options={roleOptions}
          value={filters.role}
          onChange={handleFilterChange("role")}
        />
        <ComboboxFilter
          label="Entity"
          placeholder="Select Entity"
          options={entityOptions}
          value={filters.entity}
          onChange={handleFilterChange("entity")}
        />
      </div>
    </div>
  );
};

export default FilterBar;

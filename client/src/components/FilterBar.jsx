import { useState } from "react";

export default function FilterBar({ setFilters }) {
  const [college, setCollege] = useState("");
  const [location, setLocation] = useState("");

  const applyFilters = () => {
    setFilters({
      college,
      location,
    });
  };

  return (
    <div className="flex gap-4 justify-end mb-6">

      <input
        type="text"
        placeholder="College"
        value={college}
        onChange={(e) => setCollege(e.target.value)}
        className="bg-gray-700 text-white px-3 py-2 rounded-md"
      />

      <input
        type="text"
        placeholder="Location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        className="bg-gray-700 text-white px-3 py-2 rounded-md"
      />

      <button
        onClick={applyFilters}
        className="bg-blue-500 px-4 py-2 rounded-md hover:bg-blue-600"
      >
        Apply
      </button>

    </div>
  );
}
import { useState } from "react";
import Navbar from "../components/Navbar";
import Leaderboard from "../components/Leaderboard";
import FilterBar from "../components/FilterBar";

export default function Dashboard() {
  const [filters, setFilters] = useState({});

  return (
    <div className="h-screen flex flex-col bg-gray-900 text-white">

      <Navbar />

      <div className="flex flex-1">

        <div className="w-1/5 bg-gray-800 p-4">
          <h2>Friends</h2>
        </div>

        <div className="flex-1 p-6">
          <div className="bg-gray-800 rounded-2xl p-6">

            <FilterBar setFilters={setFilters} />

            <Leaderboard filters={filters} />

          </div>
        </div>

        <div className="w-1/5 bg-gray-800 p-4">
          <h2>Explore</h2>
        </div>

      </div>
    </div>
  );
}
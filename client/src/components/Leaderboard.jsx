import { useEffect, useState } from "react";
import { getLeaderboard } from "../services/api";

export default function Leaderboard({ filters }) {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchData();
  }, [filters]);

  const fetchData = async () => {
    try {
      const res = await getLeaderboard({
        page: 1,
        limit: 10,
        ...filters,
      });

      setData(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Leaderboard</h2>

      <div className="overflow-hidden rounded-lg border border-gray-700">
        <table className="w-full text-left">

          <thead className="bg-gray-700 text-gray-300">
            <tr>
              <th className="p-3">Rank</th>
              <th className="p-3">Username</th>
              <th className="p-3">Score</th>
            </tr>
          </thead>

          <tbody>
            {data.map((user, index) => (
              <tr
                key={user.rank}
                className={`border-t border-gray-700 hover:bg-gray-700 transition ${
                  index === 0 ? "bg-yellow-500/20" : ""
                }`}
              >
                <td className="p-3 font-semibold">{user.rank}</td>
                <td className="p-3">{user.username}</td>
                <td className="p-3">{user.score}</td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}
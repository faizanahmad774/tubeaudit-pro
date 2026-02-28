import React from "react";

export default function VideoTable({ videos }) {
  return (
    <div className="mt-6 border rounded-lg overflow-hidden shadow-md">
      <table className="w-full text-left table-auto">
        <thead className="bg-yellow-100">
          <tr>
            <th className="p-3 text-black">Title</th>
            <th className="p-3 text-black">Views</th>
            <th className="p-3 text-black">Engagement %</th>
            <th className="p-3 text-black">Video Score</th>
          </tr>
        </thead>
        <tbody>
          {videos.map((v) => (
            <tr key={v.id} className="border-t hover:bg-green-900 transition">
              <td className="p-3 font-medium">{v.snippet.title}</td>
              <td className="p-3">{v.statistics.viewCount}</td>
              <td className="p-3">{v.engagementRate?.toFixed(2)}%</td>
              <td className="p-3">
                <div className="w-full bg-gray-200 rounded h-3">
                  <div
                    className={`h-3 rounded ${
                      v.totalScore > 70
                        ? "bg-green-500"
                        : v.totalScore > 40
                        ? "bg-yellow-400"
                        : "bg-red-500"
                    }`}
                    style={{ width: `${v.totalScore}%` }}
                  ></div>
                </div>
                <span className="text-sm">{v.totalScore}/100</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const defaultData = [
  { day: "Mon", hours: 8.5 },
  { day: "Tue", hours: 9.2 },
  { day: "Wed", hours: 8.8 },
  { day: "Thu", hours: 9.5 },
  { day: "Fri", hours: 8.3 },
  { day: "Sat", hours: 7.8 },
  { day: "Sun", hours: 6.5 }
];

function Chart({ data = defaultData }) {
  return (
    <div
      style={{
        width: "100%",
        height: 260,
        background: "#ffffff",
        borderRadius: "16px",
        border: "1px solid #e5e7eb",
        padding: "16px"
      }}
    >
      <h3 style={{ margin: "0 0 12px", fontSize: "14px" }}>Crew Duty Summary</h3>
      <ResponsiveContainer width="100%" height="90%">
        <BarChart data={data}>
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="hours" fill="#2563eb" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default Chart;

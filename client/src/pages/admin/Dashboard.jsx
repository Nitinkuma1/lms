import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const Dashboard = () => {
  const courseData = [
    { name: "Course 1", price: 200 },
    { name: "Course 2", price: 400 },
    { name: "Course 3", price: 600 },
    { name: "Course 4", price: 800 },
  ];

  return (
    <div className="p-10 grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      <div className="bg-white shadow-lg p-4 rounded-lg hover:shadow-xl transition-shadow duration-300">
        <h2 className="text-lg font-semibold">Total Sales</h2>
        <p className="text-3xl font-bold text-blue-600">200</p>
      </div>

      <div className="bg-white shadow-lg p-4 rounded-lg hover:shadow-xl transition-shadow duration-300">
        <h2 className="text-lg font-semibold">Total Revenue</h2>
        <p className="text-3xl font-bold text-blue-600">₹50,000</p>
      </div>

      <div className="bg-white shadow-lg p-4 rounded-lg hover:shadow-xl transition-shadow duration-300 col-span-1 sm:col-span-2 md:col-span-3 lg:col-span-4">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          Course Prices
        </h2>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={courseData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip formatter={(value) => [`₹${value}`]} />
            <Line type="monotone" dataKey="price" stroke="#4a90e2" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Dashboard;

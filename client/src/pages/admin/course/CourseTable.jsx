import React from "react";
import { useGetCreatorCourseQuery } from "../../../features/api/courseApi";
import { useNavigate } from "react-router-dom";
import { Pencil } from "lucide-react";
const invoices = [
  {
    invoice: "INV001",
    paymentStatus: "Paid",
    totalAmount: "$250.00",
    paymentMethod: "Credit Card",
  },
  {
    invoice: "INV002",
    paymentStatus: "Pending",
    totalAmount: "$150.00",
    paymentMethod: "PayPal",
  },
  {
    invoice: "INV003",
    paymentStatus: "Unpaid",
    totalAmount: "$350.00",
    paymentMethod: "Bank Transfer",
  },
  {
    invoice: "INV004",
    paymentStatus: "Paid",
    totalAmount: "$450.00",
    paymentMethod: "Credit Card",
  },
  {
    invoice: "INV005",
    paymentStatus: "Paid",
    totalAmount: "$550.00",
    paymentMethod: "PayPal",
  },
  {
    invoice: "INV006",
    paymentStatus: "Pending",
    totalAmount: "$200.00",
    paymentMethod: "Bank Transfer",
  },
  {
    invoice: "INV007",
    paymentStatus: "Unpaid",
    totalAmount: "$300.00",
    paymentMethod: "Credit Card",
  },
];
const CourseTable = () => {
  const { data, isLoading } = useGetCreatorCourseQuery();
  const navigate = useNavigate();
  const courses = [];
  if (isLoading) return <h1>Loading...</h1>;
  return (
    <div className="p-15">
      <button
        onClick={() => navigate(`create`)}
        className="mb-4 bg-black text-white px-4 py-2 rounded cursor-pointer transition"
      >
        Create a new course
      </button>
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300">
          <caption className="text-lg font-semibold my-2">
            A list of your recent courses.
          </caption>
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-4 py-2 w-[100px]">Price</th>
              <th className="border px-4 py-2">Status</th>
              <th className="border px-4 py-2">Title</th>
              <th className="border px-4 py-2 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {data.courses.map((course) => (
              <tr key={course._id} className="border hover:bg-gray-50">
                <td className="border px-4 py-2">
                  {course?.coursePrice || "NA"}
                </td>
                <td className="border px-4 py-2">
                  <span
                    className={`px-2 py-1 text-xs font-semibold rounded ${
                      course.isPublished
                        ? "bg-green-500 text-white"
                        : "bg-gray-500 text-white"
                    }`}
                  >
                    {course.isPublished ? "Published" : "Draft"}
                  </span>
                </td>
                <td className="border px-4 py-2">{course.courseTitle}</td>
                <td className="border px-4 py-2 text-right">
                  <button
                    className="text-black hover:underline cursor-pointer"
                    onClick={() => navigate(`${course._id}`)}
                  >
                    <Pencil className="h-5 w-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CourseTable;

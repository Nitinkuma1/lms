import React from "react";
import Course from "./Course";
import { useGetPublishedCourseQuery } from "../../features/api/courseApi";
const Courses = () => {
  const courses = [1, 2, 3, 4, 5, 6];
  const { data, isLoading, isError } = useGetPublishedCourseQuery();
  if (isError) return <h1>Some error occurred while fetching courses.</h1>;
  return (
    <div className="bg-gray-50">
      <div className="max-w-7xl mx-auto p-6">
        <h2 className="font-bold text-3xl text-center mb-10">Our Courses</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {isLoading
            ? Array.from({ length: 2 }).map((_, index) => (
                <CourseSkeleton key={index} />
              ))
            : data?.courses &&
              data.courses.map((course, index) => (
                <Course key={index} course={course} />
              ))}
        </div>
      </div>
    </div>
  );
};
export default Courses;

// Named Export
export const CourseSkeleton = () => {
  return (
    <div className="bg-white shadow-md hover:shadow-lg transition-shadow rounded-lg overflow-hidden">
      {/* Placeholder image */}
      <div className="w-full h-36 bg-gray-200"></div>

      <div className="px-5 py-4 space-y-3">
        {/* Placeholder title */}
        <div className="h-6 w-3/4 bg-gray-300 rounded-md"></div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Placeholder avatar */}
            <div className="h-6 w-6 rounded-full bg-gray-300"></div>
            {/* Placeholder name */}
            <div className="h-4 w-20 bg-gray-300 rounded-md"></div>
          </div>
          {/* Placeholder price */}
          <div className="h-4 w-16 bg-gray-300 rounded-md"></div>
        </div>

        {/* Placeholder button or extra content */}
        <div className="h-4 w-1/4 bg-gray-300 rounded-md"></div>
      </div>
    </div>
  );
};

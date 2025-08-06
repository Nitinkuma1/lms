import React from "react";
import { Link } from "react-router-dom";
import CourseTab from "./CourseTab";

const EditCourse = () => {
  return (
    <div className="flex-1 p-30">
      <div className="flex items-center justify-between mb-5">
        <h1 className="font-bold text-xl">
          Add detailed information regarding the course
        </h1>
        <Link to="lecture">
          <button className="text-blue-600 hover:text-blue-800 underline">
            Go to lectures page
          </button>
        </Link>
      </div>
      <CourseTab />
    </div>
  );
};

export default EditCourse;

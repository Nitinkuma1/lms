import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import ReactPlayer from "react-player";
import { BadgeInfo, Lock, PlayCircle } from "lucide-react";
import { useGetPublishedCourseQuery } from "../../features/api/courseApi";

const CourseDetail = () => {
  const params = useParams();
  const courseId = params.courseId;
  const navigate = useNavigate();
  const { data, isLoading, isError } = useGetPublishedCourseQuery();

  if (isLoading) return <h1 className="text-center text-xl">Loading...</h1>;
  if (isError)
    return (
      <h1 className="text-center text-xl text-red-500">
        Failed to load course details
      </h1>
    );
  const purchased = false;
  const handleContinueCourse = () => {
    if (!purchased) {
      navigate(`/course-progress/${courseId}`);
    }
  };
  const { course } = data;
  const lectures = [1, 2, 3];

  return (
    <div className="space-y-5">
      {/* Course Header */}
      <div className="bg-gray-800 text-white">
        <div className="max-w-7xl mx-auto py-8 px-4 md:px-8 flex flex-col gap-2">
          <h1 className="font-bold text-2xl md:text-3xl"></h1>
          <p className="text-base md:text-lg">{"Course Sub-title"}</p>
          <p>
            Created By{" "}
            <span className="text-indigo-300 underline italic">Nitin</span>
          </p>
          <div className="flex items-center gap-2 text-sm">
            <BadgeInfo size={16} />
            <p>Last updated </p>
          </div>
          <p>Students enrolled:</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto my-5 px-4 md:px-8 flex flex-col lg:flex-row justify-between gap-10">
        {/* Left Section */}
        <div className="w-full lg:w-2/3 space-y-5">
          <h1 className="font-bold text-xl md:text-2xl">Description</h1>
          <p className="text-sm" />

          {/* Course Content */}
          <div className="border rounded-lg shadow-md p-4 bg-white">
            <h2 className="text-lg font-semibold mb-1">Course Content</h2>
            <p className="text-sm text-gray-600 mb-3">lectures</p>
            <div className="space-y-2">
              {lectures.map((lecture, idx) => (
                <div key={idx} className="flex items-center gap-3 text-sm">
                  <span>
                    {purchased ? <PlayCircle size={14} /> : <Lock size={14} />}
                  </span>
                  <p></p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="w-full lg:w-1/3">
          <div className="border rounded-lg shadow-md bg-white overflow-hidden">
            <div className="p-4">
              {/* Video Player */}
              <div className="w-full aspect-video mb-4 bg-black rounded-lg overflow-hidden">
                <ReactPlayer width="100%" height="100%" controls={true} />
              </div>

              {/* Course Info */}
              <h1 className="text-lg font-semibold mb-1"></h1>
              <div className="border-t my-2"></div>
              <h2 className="text-xl font-bold mb-2">₹500</h2>

              {/* Purchase or Continue Button */}
              {purchased ? (
                <button
                  onClick={handleContinueCourse}
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition"
                >
                  Continue Course
                </button>
              ) : (
                <button
                  onClick={handleContinueCourse}
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition"
                >
                  purchase Course
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;

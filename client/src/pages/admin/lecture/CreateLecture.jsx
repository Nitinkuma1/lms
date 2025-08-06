import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  useCreateLectureMutation,
  useGetCourseLectureQuery,
} from "../../../features/api/courseApi";
import { Loader2 } from "lucide-react";
import { toast } from "react-toastify";
import Lecture from "./Lecture";

const CreateLecture = () => {
  const [lectureTitle, setLectureTitle] = useState("");
  const params = useParams();
  const courseId = params.courseId;
  const navigate = useNavigate();

  const [createLecture, { data, isLoading, isSuccess, error }] =
    useCreateLectureMutation();
  const {
    data: lectureData,
    isLoading: lectureLoading,
    isError: lectureError,
    refetch,
  } = useGetCourseLectureQuery(courseId);

  const createLectureHandler = async () => {
    await createLecture({ lectureTitle, courseId });
    refetch();
    navigate(`/admin/course/${courseId}`);
  };

  useEffect(() => {
    if (isSuccess) {
      toast.success(data.message);
      refetch();
    }
    if (error) {
      toast.error(error.data.message);
    }
  }, [isSuccess, error]);

  return (
    <div className="flex-1 mx-10">
      <div className="mb-4 p-10">
        <h1 className="font-bold text-2xl mb-2">Add a New Lecture</h1>
        <p className="text-sm text-gray-600">
          Fill in the details below to add a new lecture to your course.
        </p>
      </div>

      <div className="space-y-6">
        {/* Lecture Title Input */}
        <div>
          <label
            htmlFor="lectureTitle"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Title
          </label>
          <input
            id="lectureTitle"
            type="text"
            value={lectureTitle}
            onChange={(e) => setLectureTitle(e.target.value)}
            placeholder="Enter lecture title"
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(`/admin/course/${courseId}`)}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition cursor-pointer"
          >
            Back to Course
          </button>

          <button
            onClick={createLectureHandler}
            disabled={isLoading}
            className={`px-4 py-2 text-white rounded-lg transition ${
              isLoading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-black cursor-pointer"
            }`}
          >
            {isLoading ? (
              <div className="flex items-center">
                <Loader2 className="animate-spin h-4 w-4 mr-2" />
                Please wait...
              </div>
            ) : (
              "Create Lecture"
            )}
          </button>
        </div>

        {/* Lecture List */}
        <div className="mt-8">
          {lectureLoading ? (
            <p className="text-gray-600">Loading lectures...</p>
          ) : lectureError ? (
            <p className="text-red-500">Failed to load lectures.</p>
          ) : lectureData?.lectures?.length === 0 ? (
            <p className="text-gray-600">No lectures available.</p>
          ) : (
            <div className="space-y-4">
              {lectureData.lectures.map((lecture, index) => (
                <Lecture
                  key={lecture._id}
                  lecture={lecture}
                  courseId={courseId}
                  index={index}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreateLecture;

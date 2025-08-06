import React from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import LectureTab from "./LectureTab";

const EditLecture = () => {
  const params = useParams();
  const courseId = params.courseId;

  return (
    <div className="p-20">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <Link to={`/admin/course/${courseId}/lecture`}>
            <button
              className="p-2 border border-gray-300 rounded-full hover:bg-gray-100 transition"
              aria-label="Back to lectures"
            >
              <ArrowLeft size={16} />
            </button>
          </Link>
          <h1 className="font-bold text-2xl">Update Your Lecture</h1>
        </div>
      </div>

      <LectureTab />
    </div>
  );
};

export default EditLecture;

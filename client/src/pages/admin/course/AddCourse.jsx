import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useCreateCourseMutation } from "../../../features/api/courseApi";
const AddCourse = () => {
  const [courseTitle, setCourseTitle] = useState("");
  const [category, setCategory] = useState("");
  const [courseData, setCourseData] = useState([
    { name: "Course 1", students: 50 },
    { name: "Course 2", students: 75 },
    { name: "Course 3", students: 100 },
    { name: "Course 4", students: 150 },
  ]);
  const [createCourse, { data, isLoading, error, isSuccess }] =
    useCreateCourseMutation();
  const navigate = useNavigate();

  const getSelectedCategory = (value) => {
    setCategory(value);
  };

  const createCourseHandler = async () => {
    await createCourse({ courseTitle, category });
  };
  useEffect(() => {
    if (isSuccess) {
      toast.success(data?.message || "Course created.");
      navigate("/admin/course");
    }
  }, [isSuccess, error]);

  return (
    <div className="flex-1 mx-10 p-10">
      <div className="mb-4">
        <h1 className="font-bold text-xl">
          Let's add a course, add some basic details for your new course
        </h1>
        <p className="text-sm">Provide basic details for your new course.</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block font-medium">Title</label>
          <input
            type="text"
            value={courseTitle}
            onChange={(e) => setCourseTitle(e.target.value)}
            placeholder="Your Course Name"
            className="w-full px-3 py-2 border rounded-md"
          />
        </div>

        <div>
          <label className="block font-medium">Category</label>
          <select
            className="w-full px-3 py-2 border rounded-md"
            onChange={(e) => getSelectedCategory(e.target.value)}
            defaultValue=""
          >
            <option value="" disabled>
              Select a category
            </option>
            <option value="Next JS">Next JS</option>
            <option value="Data Science">Data Science</option>
            <option value="Frontend Development">Frontend Development</option>
            <option value="Fullstack Development">Fullstack Development</option>
            <option value="MERN Stack Development">
              MERN Stack Development
            </option>
            <option value="Javascript">Javascript</option>
            <option value="Python">Python</option>
            <option value="Docker">Docker</option>
            <option value="MongoDB">MongoDB</option>
            <option value="HTML">HTML</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <button
            className="px-4 py-2 border rounded-md hover:bg-gray-100"
            onClick={() => navigate("/admin/course")}
          >
            Back
          </button>

          <button
            className="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800 disabled:opacity-50 cursor-pointer"
            disabled={isLoading}
            onClick={createCourseHandler}
          >
            {isLoading ? "Please wait..." : "Create"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddCourse;

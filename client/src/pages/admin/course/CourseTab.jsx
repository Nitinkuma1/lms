import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import RichTextEditor from "../../../components/RichTextEditor";
import {
  useEditCourseMutation,
  useGetCourseByIdQuery,
  usePublishCourseMutation,
} from "../../../features/api/courseApi";

const CourseTab = () => {
  const [input, setInput] = useState({
    courseTitle: "",
    subTitle: "",
    description: "",
    category: "",
    courseLevel: "",
    coursePrice: "",
    courseThumbnail: "",
  });

  const params = useParams();
  const courseId = params.courseId;
  const {
    data: courseByIdData,
    isLoading: courseByIdLoading,
    refetch,
  } = useGetCourseByIdQuery(courseId);
  const [publishCourse] = usePublishCourseMutation();
  const [editCourse, { data, isLoading, isSuccess, error }] =
    useEditCourseMutation();

  useEffect(() => {
    if (courseByIdData?.course) {
      const course = courseByIdData.course;
      setInput({
        courseTitle: course.courseTitle,
        subTitle: course.subTitle,
        description: course.description,
        category: course.category,
        courseLevel: course.courseLevel,
        coursePrice: course.coursePrice,
        courseThumbnail: "",
      });
      refetch();
    }
  }, [courseByIdData]);

  const [previewThumbnail, setPreviewThumbnail] = useState("");
  const navigate = useNavigate();

  const changeEventHandler = (e) => {
    const { name, value } = e.target;
    setInput({ ...input, [name]: value });
  };

  const selectThumbnail = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setInput({ ...input, courseThumbnail: file });
      const fileReader = new FileReader();
      fileReader.onloadend = () => setPreviewThumbnail(fileReader.result);
      fileReader.readAsDataURL(file);
    }
  };

  const updateCourseHandler = async () => {
    const formData = new FormData();
    formData.append("courseTitle", input.courseTitle);
    formData.append("subTitle", input.subTitle);
    formData.append("description", input.description);
    formData.append("category", input.category);
    formData.append("courseLevel", input.courseLevel);
    formData.append("coursePrice", input.coursePrice);
    formData.append("courseThumbnail", input.courseThumbnail);
    await editCourse({ formData, courseId });
  };

  const publishStatusHandler = async (action) => {
    console.log("Lectures:", courseByIdData?.course.lectures);

    try {
      const response = await publishCourse({ courseId, query: action });
      if (response.data) {
        refetch();
        toast.success(response.data.message);
      }
    } catch (error) {
      toast.error("Failed to publish or unpublish course");
    }
  };

  useEffect(() => {
    if (isSuccess) {
      refetch();
      toast.success(data.message || "Course updated.");
    }
    if (error) {
      toast.error(error.data.message || "Failed to update course");
    }
  }, [isSuccess, error]);

  if (courseByIdLoading)
    return <h1 className="text-center text-xl">Loading...</h1>;

  return (
    <div className="border rounded-lg shadow-lg p-6 bg-white">
      <div className="flex justify-between items-center mb-5">
        <div>
          <h2 className="text-xl font-bold">Basic Course Information</h2>
          <p className="text-sm text-gray-600">
            Make changes to your courses here. Click save when you're done.
          </p>
        </div>
        <div className="space-x-2">
          <button
            onClick={() =>
              publishStatusHandler(
                courseByIdData?.course.isPublished ? "false" : "true"
              )
            }
            disabled={courseByIdData?.course.lectures.length === 0}
            className={`px-4 py-2  bg-black text-white rounded hover:bg-black hover:text-gray-200 cursor-pointer ${
              courseByIdData?.course.isPublished
                ? "bg-black text-white"
                : "bg-black text-white"
            }`}
          >
            {courseByIdData?.course.isPublished ? "Unpublish" : "Publish"}
          </button>
          <button className="px-4 py-2 bg-black text-white rounded hover:bg-black hover:text-gray-200 cursor-pointer">
            Remove Course
          </button>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block font-medium mb-1">Title</label>
          <input
            type="text"
            name="courseTitle"
            value={input.courseTitle}
            onChange={changeEventHandler}
            placeholder="Ex. Fullstack developer"
            className="w-full px-3 py-2 border rounded-md"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Subtitle</label>
          <input
            type="text"
            name="subTitle"
            value={input.subTitle}
            onChange={changeEventHandler}
            placeholder="Ex. Become a Fullstack developer from zero to hero in 2 months"
            className="w-full px-3 py-2 border rounded-md"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Description</label>
          <RichTextEditor input={input} setInput={setInput} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div>
            <label className="block font-medium mb-1">Category</label>
            <select
              name="category"
              value={input.category}
              onChange={(e) => setInput({ ...input, category: e.target.value })}
              className="w-full px-3 py-2 border rounded-md"
            >
              <option value="" disabled>
                Select a category
              </option>
              <option value="Next JS">Next JS</option>
              <option value="Data Science">Data Science</option>
              <option value="Frontend Development">Frontend Development</option>
              <option value="Fullstack Development">
                Fullstack Development
              </option>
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

          <div>
            <label className="block font-medium mb-1">Course Level</label>
            <select
              name="courseLevel"
              value={input.courseLevel}
              onChange={(e) =>
                setInput({ ...input, courseLevel: e.target.value })
              }
              className="w-full px-3 py-2 border rounded-md"
            >
              <option value="" disabled>
                Select a level
              </option>
              <option value="Beginner">Beginner</option>
              <option value="Medium">Medium</option>
              <option value="Advance">Advance</option>
            </select>
          </div>

          <div>
            <label className="block font-medium mb-1">Price (INR)</label>
            <input
              type="number"
              name="coursePrice"
              value={input.coursePrice}
              onChange={changeEventHandler}
              placeholder="199"
              className="w-full px-3 py-2 border rounded-md"
            />
          </div>
        </div>

        <div>
          <label className="block font-medium mb-1">Course Thumbnail</label>
          <input
            type="file"
            onChange={selectThumbnail}
            accept="image/*"
            className="w-full px-3 py-2 border rounded-md"
          />
          {previewThumbnail && (
            <img
              src={previewThumbnail}
              className="w-64 my-4 rounded-lg shadow-md"
              alt="Course Thumbnail"
            />
          )}
        </div>

        <div className="flex justify-end space-x-4">
          <button
            onClick={() => navigate("/admin/course")}
            className="px-4 py-2 border rounded-md hover:bg-gray-100 cursor-pointer"
          >
            Cancel
          </button>
          <button
            disabled={isLoading}
            onClick={updateCourseHandler}
            className={`px-4 py-2 border rounded-md hover:bg-gray-100 cursor-pointer ${
              isLoading
                ? "bg-gray-400 cursor-not-allowed"
                : "border rounded-md hover:bg-gray-100 "
            }`}
          >
            {isLoading ? "Please wait..." : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseTab;

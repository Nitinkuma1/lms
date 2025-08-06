import axios from "axios";
import { Loader2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  useEditLectureMutation,
  useRemoveLectureMutation,
  useGetLectureByIdQuery,
} from "../../../features/api/courseApi";
import { toast } from "react-toastify";
const MEDIA_API = "http://localhost:5678/api/v1/media";
const LectureTab = () => {
  const [lectureTitle, setLectureTitle] = useState("");
  const [uploadVideoInfo, setUploadVideoInfo] = useState(null);
  const [isFree, setIsFree] = useState(false);
  const [mediaProgress, setMediaProgress] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const params = useParams();
  const { courseId, lectureId } = params;
  const [btnDisable, setBtnDisable] = useState(true);
  const { data: lectureData } = useGetLectureByIdQuery(lectureId);
  const lecture = lectureData?.lecture;
  useEffect(() => {
    if (lecture) {
      setLectureTitle(lecture.lectureTitle);
      setIsFree(lecture.isPreviewFree);
      setUploadVideoInfo(lecture.videoInfo);
    }
  }, [lecture]);
  const fileChangeHandler = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const formData = new FormData();
      formData.append("file", file);
      setMediaProgress(true);
      try {
        const res = await axios.post(`${MEDIA_API}/upload-video`, formData, {
          onUploadProgress: ({ loaded, total }) => {
            setUploadProgress(Math.round((loaded * 100) / total));
          },
        });

        if (res.data.success) {
          console.log(res);
          setUploadVideoInfo({
            videoUrl: res.data.data.url,
            publicId: res.data.data.public_id,
          });
        }
      } catch (error) {
        console.log(error);
        toast.error("video upload failed");
      } finally {
        setMediaProgress(false);
      }
    }
  };
  const [editLecture, { data, isLoading, error, isSuccess }] =
    useEditLectureMutation();
  const [
    removeLecture,
    { data: removeData, isLoading: removeLoading, isSuccess: removeSuccess },
  ] = useRemoveLectureMutation();

  const editLectureHandler = async () => {
    console.log({ lectureTitle, uploadVideoInfo, isFree, courseId, lectureId });

    await editLecture({
      lectureTitle,
      videoInfo: uploadVideoInfo,
      isPreviewFree: isFree,
      courseId,
      lectureId,
    });
  };
  const removeLectureHandler = async () => {
    await removeLecture(lectureId);
  };
  useEffect(() => {
    if (isSuccess) {
      toast.success(data.message);
    }
    if (error) {
      toast.error(error.data.message);
    }
  }, [isSuccess, error]);
  useEffect(() => {
    if (removeSuccess) {
      toast.success(removeData.message);
    }
  }, [removeSuccess]);
  return (
    <div className="border border-gray-300 rounded-lg shadow-sm p-10 bg-white">
      {/* Header Section */}
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-xl font-bold">Edit Lecture</h2>
          <p className="text-gray-600">
            Make changes and click save when done.
          </p>
        </div>
        <button
          onClick={removeLectureHandler}
          className="bg-black text-white px-4 py-2 rounded-md  transition cursor-pointer"
        >
          {removeLoading ? (
            <div className="flex items-center">
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Please wait
            </div>
          ) : (
            "Remove Lecture"
          )}
        </button>
      </div>

      {/* Title Input */}
      <div className="mb-4">
        <label className="block font-medium mb-1">Title</label>
        <input
          value={lectureTitle}
          onChange={(e) => setLectureTitle(e.target.value)}
          type="text"
          placeholder="Ex. Introduction to JavaScript"
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
        />
      </div>

      {/* Video Upload */}
      <div className="mb-4">
        <label className="block font-medium mb-1">
          Video <span className="text-red-500">*</span>
        </label>
        <input
          type="file"
          accept="video/*"
          onChange={fileChangeHandler}
          className="block w-full border border-gray-300 rounded-md p-2"
        />
      </div>

      {/* Switch for Free Video */}
      <div className="flex items-center mb-4">
        <div
          className={`relative inline-flex items-center h-6 rounded-full w-11 cursor-pointer transition ${
            isFree ? "bg-black" : "bg-gray-300"
          }`}
          onClick={() => setIsFree(!isFree)}
        >
          <span
            className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${
              isFree ? "translate-x-6" : "translate-x-1"
            }`}
          />
        </div>
        <label
          htmlFor="is-free"
          className="ml-3 text-gray-700 font-medium cursor-pointer"
        >
          Is this video FREE
        </label>
      </div>

      {/* Progress Bar */}
      {mediaProgress && (
        <div className="mb-4">
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-black h-3 rounded-full"
              style={{ width: `${uploadProgress}%` }}
            />
          </div>
          <p className="text-sm text-gray-600 mt-1">
            {uploadProgress}% uploaded
          </p>
        </div>
      )}

      {/* Update Button */}
      <button
        onClick={editLectureHandler}
        disabled={isLoading}
        className={`px-4 py-2 rounded-md text-white ${
          isLoading
            ? "bg-gray-600 cursor-not-allowed"
            : "bg-black cursor-pointer"
        } transition`}
      >
        {isLoading ? (
          <div className="flex items-center">
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Please wait
          </div>
        ) : (
          "Update Lecture"
        )}
      </button>
    </div>
  );
};

export default LectureTab;

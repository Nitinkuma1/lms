import React, { useState } from "react";
import { toast } from "react-toastify";
import Course from "./Course";
import {
  useLoadUserQuery,
  useUpdateUserMutation,
} from "../../features/api/authApi";
import { useEffect } from "react";
const Profile = () => {
  const { data, isLoading, refetch } = useLoadUserQuery();
  const [showEditForm, setShowEditForm] = useState(false);
  const [name, setName] = useState("");
  const [profilePhoto, setProfilePhoto] = useState(null);
  //const [updateUserIsLoading, setUpdateUserIsLoading] = useState(false);
  const [
    updateUser,
    {
      data: updateUserData,
      isError,
      isLoading: updateUserIsLoading,
      error,
      isSuccess,
    },
  ] = useUpdateUserMutation();
  const onChangeHandler = (e) => {
    const file = e.target.files?.[0];
    if (file) setProfilePhoto(file);
  };
  const updateUserHandler = async () => {
    /*console.log(name, profilePhoto);*/
    const formData = new FormData();
    formData.append("name", name);
    formData.append("profilePhoto", profilePhoto);
    await updateUser(formData);
    setShowEditForm(false);
  };
  useEffect(() => {
    if (isSuccess) {
      refetch();
      toast.success(data.message || "Profile updated.");
    }
    if (isError) {
      toast.error(error.message || "Failed to update profile");
    }
  }, [error, updateUserData, isSuccess, isError]);
  useEffect(() => {
    refetch();
  }, []);

  if (isLoading) return <h1>Profile Loading...</h1>;
  const user = data && data.user;
  return (
    <div className="max-w-4xl mx-auto px-4 my-24">
      <h1 className="font-bold text-2xl text-center md:text-left">PROFILE</h1>

      <div className={`relative ${showEditForm ? "blur-sm" : ""}`}>
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 my-5">
          <img
            src={user.photoUrl || "https://i.pravatar.cc/150?img=12"}
            alt="Profile"
            className="h-24 w-24 rounded-full object-cover"
          />
          <div className="w-full">
            <div className="mb-2">
              <h1 className="font-semibold text-gray-800">
                Name:{" "}
                <span className="font-normal text-gray-700 ml-2">
                  {user.name}
                </span>
              </h1>
            </div>
            <div className="mb-2">
              <h1 className="font-semibold text-gray-800">
                Email:{" "}
                <span className="font-normal text-gray-700 ml-2">
                  {user.email}
                </span>
              </h1>
            </div>
            <div className="mb-2 flex items-center justify-between">
              <h1 className="font-semibold text-gray-800">
                Role:{" "}
                <span className="font-normal text-gray-700 ml-2">
                  {user.role.toUpperCase()}
                </span>
              </h1>
              <button
                onClick={() => setShowEditForm(true)}
                className="bg-black text-white px-3 py-1.5 text-sm rounded-md hover:bg-gray-900 transition"
              >
                Edit Profile
              </button>
            </div>
          </div>
        </div>
      </div>

      {showEditForm && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/30">
          <div className="max-w-sm w-full mx-auto p-4 border rounded-md shadow-lg bg-white relative">
            <h2 className="text-base font-semibold mb-1">Edit Profile</h2>
            <p className="text-xs text-gray-500 mb-3">
              Update your profile details and save changes.
            </p>

            <div className="space-y-3">
              <div className="flex items-center">
                <label className="w-1/3 text-sm text-gray-700 font-medium">
                  Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name"
                  className="w-2/3 p-1 border rounded-md text-sm focus:ring focus:ring-gray-300"
                />
              </div>
              <div className="flex items-center">
                <label className="w-1/3 text-sm text-gray-700 font-medium">
                  Photo
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={onChangeHandler}
                  className="w-2/3 text-xs p-1 border rounded-md"
                />
              </div>
            </div>

            <div className="mt-4 flex justify-between">
              <button
                onClick={() => setShowEditForm(false)}
                className="text-sm text-gray-600 hover:underline"
              >
                Cancel
              </button>
              <button
                onClick={updateUserHandler}
                disabled={updateUserIsLoading}
                className="bg-black text-white px-3 py-1.5 text-sm rounded-md hover:bg-gray-900 transition disabled:opacity-50 flex items-center"
              >
                {updateUserIsLoading ? (
                  <>
                    <svg
                      className="animate-spin h-4 w-4 mr-2"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="white"
                        strokeWidth="4"
                        fill="none"
                      />
                    </svg>
                    Saving...
                  </>
                ) : (
                  "Save Changes"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
      <div>
        <h1 className="font-medium text-lg">Courses you're enrolled in</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 my-5">
          {user.enrolledCourses.length === 0 ? (
            <h1>You haven't enrolled yet</h1>
          ) : (
            user.enrolledCourses.map((course) => (
              <Course course={course} key={course._id} />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;

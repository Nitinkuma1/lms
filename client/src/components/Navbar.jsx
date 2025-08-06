import React, { useState } from "react";
import { IoSchoolSharp } from "react-icons/io5";
import Darkmode from "../Darkmode";
import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useLogoutUserMutation } from "../features/api/authApi";
import { toast } from "react-toastify";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
const Navbar = () => {
  const user = useSelector((store) => store.auth.user);
  // State for controlling dropdown visibility
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [subMenuOpen, setSubMenuOpen] = useState(false);

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen); // Toggle the dropdown visibility
    setSubMenuOpen(false); // Reset submenu to closed when dropdown is toggled
  };
  const navigate = useNavigate();
  const toggleSubMenu = () => setSubMenuOpen(!subMenuOpen); // Toggle submenu visibility

  // Simulate a user state (true for logged in, false for not logged in)
  // Change this value to true to see the Avatar and dropdown
  const [logoutUser, { data, isSuccess }] = useLogoutUserMutation();
  const logoutHandler = async () => {
    await logoutUser();
  };
  useEffect(() => {
    if (isSuccess) {
      toast.success(data.message || "User log out.");
      navigate("/login");
    }
  }, [isSuccess]);
  console.log(user);
  console.log("User Profile Picture:", user?.photoUrl);

  return (
    <div className="h-16 bg-white border-b border-b-gray-200 fixed top-0 left-0 right-0 duration-300 z-10">
      <div className="max-w-7xl mx-auto flex justify-between items-center gap-10 h-full px-4">
        {/* Logo Section */}
        <div className="flex items-center gap-2">
          <IoSchoolSharp size={30} className="text-black" />
          <Link to="/">
            <h1 className="font-extrabold text-2xl text-black">E-Learning</h1>
          </Link>
        </div>

        {/* Conditional Rendering for Avatar or Login/Signup */}
        <div className="flex items-center gap-4">
          {user ? (
            // Avatar Dropdown Menu when user is logged in
            <div className="relative inline-block text-left">
              <div className="relative w-10 h-10">
                <button
                  type="button"
                  onClick={toggleDropdown}
                  className="absolute inset-0 w-10 h-10 rounded-full border border-gray-300 bg-gray-200 flex justify-center items-center opacity-0"
                ></button>

                <img
                  src={user?.photoUrl || "https://i.pravatar.cc/100?img=52"}
                  className="w-10 h-10 rounded-full object-cover border border-gray-300"
                  alt="User Avatar"
                />
              </div>

              {/* Dropdown Menu Content */}
              {dropdownOpen && (
                <div className="dropdown-menu absolute right-0 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                  <div className="py-1">
                    <a
                      href="#"
                      className="text-gray-700 text-xl font-semibold px-4 py-3 flex items-center"
                    >
                      <IoSchoolSharp className="inline mr-2" />
                      My Account
                      <span className="text-gray-400 text-xs ml-2">⇧⌘P</span>
                    </a>
                    <a
                      href="#"
                      className="text-gray-700 text-xl font-semibold px-4 py-3 block"
                    >
                      <Link to="my-learning">My Learning</Link>
                      <span className="text-gray-400 text-xs ml-2">⌘B</span>
                    </a>
                    <a
                      href="#"
                      className="text-gray-700 text-xl font-semibold px-4 py-3 block"
                    >
                      <Link to="profile">Edit profile</Link>
                      <span className="text-gray-400 text-xs ml-2">⌘S</span>
                    </a>
                    <a
                      href="#"
                      className="text-gray-700 text-xl font-semibold px-4 py-3 block"
                      onClick={logoutHandler}
                    >
                      Logout
                      <span className="text-gray-400 text-xs ml-2">⌘K</span>
                    </a>
                  </div>

                  <div className="border-t border-gray-100"></div>
                  {user.role == "instructor" && (
                    <>
                      <Link
                        to="/admin/dashboard"
                        className="text-gray-700 text-xl font-semibold px-4 py-3 block"
                      >
                        Dashboard
                        <span className="text-gray-400 text-xs ml-2">⇧⌘Q</span>
                      </Link>
                    </>
                  )}
                </div>
              )}
            </div>
          ) : (
            // Login and Signup buttons when user is not logged in
            <div className="flex gap-4">
              <button
                className="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800"
                onClick={() => navigate("/login")}
              >
                Login
              </button>
              <button
                className="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800"
                onClick={() => navigate("/login")}
              >
                Sign Up
              </button>
            </div>
          )}

          {/* Darkmode button visible regardless of user state */}
          <button className="ml-4">
            <Darkmode />
          </button>
        </div>
      </div>
    </div>
  );
};
export default Navbar;

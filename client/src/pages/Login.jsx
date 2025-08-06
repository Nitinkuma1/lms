import "../styles.css";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import {
  useRegisterUserMutation,
  useLoginUserMutation,
} from "../features/api/authApi";
const Login = () => {
  const [tab, setTab] = useState("login");

  const [signupInput, setSignupInput] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loginInput, setLoginInput] = useState({ email: "", password: "" });

  const changeInputHandler = (e, type) => {
    const { name, value } = e.target;
    if (type === "signup") {
      setSignupInput({ ...signupInput, [name]: value });
    } else {
      setLoginInput({ ...loginInput, [name]: value });
    }
  };
  const [
    registerUser,
    {
      data: registerData,
      error: registerError,
      isLoading: registerIsLoading,
      isSuccess: registerIsSuccess,
    },
  ] = useRegisterUserMutation();
  const [
    loginUser,
    {
      data: loginData,
      error: loginError,
      isLoading: loginIsLoading,
      isSuccess: loginIsSuccess,
    },
  ] = useLoginUserMutation();
  const navigate = useNavigate();
  const handleRegistration = async (type) => {
    const inputData = type === "signup" ? signupInput : loginInput;
    const action = type === "signup" ? registerUser : loginUser;
    await action(inputData);
  };
  useEffect(() => {
    if (registerIsSuccess && registerData) {
      toast.success(registerData.message || "Signup successful.");
    }
    if (registerError) {
      toast.error(registerError.data.message || "Signup Failed");
    }
    if (loginIsSuccess && loginData) {
      toast.success(loginData.message || "Login successful.");
      navigate("/");
    }
    if (loginError) {
      toast.error(loginError.data.message || "login Failed");
    }
  }, [
    loginIsLoading,
    registerIsLoading,
    loginData,
    registerData,
    loginError,
    registerError,
  ]);

  return (
    <div className="flex items-center w-full justify-center min-h-screen bg-gray-100">
      <div className="max-w-md w-full mx-auto bg-white p-8 rounded-2xl shadow-lg">
        {/* Tabs navigation */}
        <div className="tabs flex justify-center items-center space-x-6 mb-8">
          <button
            onClick={() => setTab("login")}
            className={`px-6 py-2 text-lg font-medium transition-all duration-300 ease-in-out ${
              tab === "login"
                ? "border-b-4 border-black text-black transform scale-105"
                : "text-[#444] hover:text-black"
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setTab("signup")}
            className={`px-6 py-2 text-lg font-medium transition-all duration-300 ease-in-out ${
              tab === "signup"
                ? "border-b-4 border-black text-black transform scale-105"
                : "text-[#444] hover:text-black"
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* Login Tab */}
        {tab === "login" && (
          <div className="space-y-6">
            <div className="space-y-4">
              <label className="text-[#444] font-medium" htmlFor="email-login">
                Email
              </label>
              <input
                id="email-login"
                name="email"
                value={loginInput.email}
                type="email"
                placeholder="Enter your email"
                onChange={(e) => changeInputHandler(e, "login")}
                className="input-field"
              />
            </div>
            <div className="space-y-4">
              <label
                className="text-[#444] font-medium"
                htmlFor="password-login"
              >
                Password
              </label>
              <input
                id="password-login"
                name="password"
                value={loginInput.password}
                type="password"
                placeholder="Enter your password"
                onChange={(e) => changeInputHandler(e, "login")}
                className="input-field"
              />
            </div>
            <button
              disabled={loginIsLoading}
              onClick={() => handleRegistration("login")}
              className="w-full bg-[#444] hover:bg-[#333] text-white rounded-lg py-3 font-semibold"
            >
              {loginIsLoading ? (
                <span className="flex items-center gap-2 text-gray-500">
                  Please wait...
                </span>
              ) : (
                <span className="text-white">Login</span>
              )}
            </button>
          </div>
        )}

        {/* Sign-Up Tab */}
        {tab === "signup" && (
          <div className="space-y-6">
            <div className="space-y-4">
              <label className="text-[#444] font-medium" htmlFor="name-signup">
                Name
              </label>
              <input
                id="name-signup"
                name="name"
                value={signupInput.name}
                type="text"
                placeholder="Enter your username"
                onChange={(e) => changeInputHandler(e, "signup")}
                className="input-field"
              />
            </div>
            <div className="space-y-4">
              <label className="text-[#444] font-medium" htmlFor="email-signup">
                Email
              </label>
              <input
                id="email-signup"
                name="email"
                value={signupInput.email}
                type="email"
                placeholder="Enter your email"
                onChange={(e) => changeInputHandler(e, "signup")}
                className="input-field"
              />
            </div>
            <div className="space-y-4">
              <label
                className="text-[#444] font-medium"
                htmlFor="password-signup"
              >
                Password
              </label>
              <input
                id="password-signup"
                name="password"
                value={signupInput.password}
                type="password"
                placeholder="Enter your password"
                onChange={(e) => changeInputHandler(e, "signup")}
                className="input-field"
              />
            </div>
            <button
              onClick={() => handleRegistration("signup")}
              className="w-full bg-[#444] hover:bg-[#333] text-white rounded-lg py-3 font-semibold"
            >
              {registerIsLoading ? (
                <span className="flex items-center gap-2 text-gray-500">
                  Please wait...
                </span>
              ) : (
                <span className="text-white">Signup</span>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;

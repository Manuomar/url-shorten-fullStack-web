import React, { useState, useContext } from "react";
import PasswordInput from "../components/PasswordInput";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { LoginContext } from "../Context/LoginContext";

export default function LoginSignup() {
  const navigate = useNavigate();
  const { setislogin } = useContext(LoginContext);

  const [isSignup, setIsSignup] = useState(false);

  // Loading states
  const [loginLoading, setLoginLoading] = useState(false);
  const [signupLoading, setSignupLoading] = useState(false);

  // Error states
  const [loginError, setLoginError] = useState("");
  const [signupError, setSignupError] = useState("");

  // ------------------------------
  // SIGNUP FUNCTION
  // ------------------------------
  async function handleSignup(e) {
    e.preventDefault();
    setSignupLoading(true);
    setSignupError("");

    try {
      const formdata = new FormData(e.target);
      const email = formdata.get("email");
      const username = formdata.get("username");
      const password = formdata.get("password");

      const res = await axios.post("/api/users/register", {
        email,
        username,
        password,
      });

      localStorage.setItem("token", res.data.user.token);
      setislogin(true);
      navigate("/");

    } catch (err) {
      console.log("Signup error:", err);
      const msg = err.response?.data?.message || "User already exists";
      setSignupError(msg);
    } finally {
      setSignupLoading(false);
    }
  }

  // ------------------------------
  // LOGIN FUNCTION
  // ------------------------------
  async function handleLogin(e) {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError("");

    try {
      const formdata = new FormData(e.target);
      const username = formdata.get("username");
      const password = formdata.get("password");

      const res = await axios.post("/api/users/login", { username, password });

      localStorage.setItem("token", res.data.user.token);
      setislogin(true);
      navigate("/");

    } catch (err) {
      console.log("Login error:", err);
      const msg = err.response?.data?.message || "Invalid username or password";
      setLoginError(msg);
    } finally {
      setLoginLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#212121] px-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-8">

        {/* Title */}
        <h2 className="text-3xl font-bold text-center mb-6 transition-all duration-700">
          {isSignup ? "Signup" : "Login"}
        </h2>

        {/* Switch Buttons */}
        <div className="relative flex bg-gray-200 rounded-xl mb-6">
          <div
            className="absolute h-full w-1/2 bg-gradient-to-r from-amber-700 to-amber-500 rounded-xl transition-transform duration-700"
            style={{
              transform: isSignup ? "translateX(100%)" : "translateX(0%)",
            }}
          ></div>

          <button
            onClick={() => setIsSignup(false)}
            className={`w-1/2 py-2 font-semibold z-10 ${
              !isSignup ? "text-white" : "text-black"
            }`}
          >
            Login
          </button>

          <button
            onClick={() => setIsSignup(true)}
            className={`w-1/2 py-2 font-semibold z-10 ${
              isSignup ? "text-white" : "text-black"
            }`}
          >
            Signup
          </button>
        </div>

        {/* Slider Container */}
        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-700 w-[200%]"
            style={{
              transform: isSignup ? "translateX(-50%)" : "translateX(0%)",
            }}
          >

            {/* ---------------------------- LOGIN FORM ---------------------------- */}
            <form className="w-1/2 px-2" onSubmit={handleLogin}>

              {loginError && (
                <p className="text-red-600 text-sm mb-2">{loginError}</p>
              )}

              <div className="mb-4">
                <input
                  type="text"
                  name="username"
                  placeholder="Username"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div className="mb-4">
                <PasswordInput name="password" placeholder="Password" />
              </div>

              <a href="#" className="text-blue-600 text-sm float-right">
                Forgot password?
              </a>

              <button
                type="submit"
                disabled={loginLoading}
                className="w-full mt-5 py-3 bg-amber-700 hover:bg-amber-500 text-white rounded-xl font-semibold"
              >
                {loginLoading ? "Logging in..." : "Login"}
              </button>

              <p className="text-center text-sm mt-4">
                Not a member?{" "}
                <span
                  className="text-blue-600 cursor-pointer"
                  onClick={() => setIsSignup(true)}
                >
                  Signup now
                </span>
              </p>
            </form>

            {/* ---------------------------- SIGNUP FORM ---------------------------- */}
            <form className="w-1/2 px-2" onSubmit={handleSignup}>

              {signupError && (
                <p className="text-red-600 text-sm mb-2">{signupError}</p>
              )}

              <div className="mb-4">
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div className="mb-4">
                <input
                  type="text"
                  name="username"
                  placeholder="Username"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div className="mb-4">
                <PasswordInput name="password" placeholder="Password" />
              </div>

              <button
                type="submit"
                disabled={signupLoading}
                className="w-full mt-5 py-3 bg-amber-700 hover:bg-amber-500 text-white rounded-xl font-semibold"
              >
                {signupLoading ? "Signing up..." : "Signup"}
              </button>
            </form>

          </div>
        </div>

      </div>
    </div>
  );
}

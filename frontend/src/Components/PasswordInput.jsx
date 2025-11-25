import React, { useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

export default function PasswordInput({ placeholder }) {
  const [show, setShow] = useState(false);

  return (
    <div className="relative">
      <input
        type={show ? "text" : "password"}
        name="password"
        placeholder={placeholder}
        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
      />

      <span
        onClick={() => setShow(!show)}
        className="absolute right-4 top-3 cursor-pointer text-gray-500 text-xl"
      >
        {show ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
      </span>
    </div>
  );
}

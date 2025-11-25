import React, { useContext, useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { LoginContext } from "../Context/LoginContext";
import { isAuth } from "../Context/isAuth.js";
function ProtectedRoute({ children }) {

  return isAuth() ? children : <Navigate to="/login"  />;
}

export default ProtectedRoute;

import { useContext } from "react";
import { Outlet, Navigate } from "react-router-dom";

import { UserContext } from "../context/UserContext.jsx";


export function GuestRoutes() {
  const {user,loading} = useContext(UserContext);
  
  if (loading) {
    return <div>Loading ....</div>
  }

  if (user) {
    return <Navigate to="/docmind-ai" replace />;
  }

  return <Outlet />;
}
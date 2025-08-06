import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { type RootState } from "../redux/store";
import { sessionKeys } from "../constants";
import { logout } from "../redux/loginSlice";
import { useNavigate } from "react-router-dom";

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isLoggedin = useSelector((state: RootState) => state.login.isLoggedin);

  const username = sessionStorage.getItem(sessionKeys.userName);

  if (!isLoggedin) {
    console.log("dashboard - not logged");
    return null;
  }
  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
    sessionStorage.removeItem(sessionKeys.USERTOKEN);
  };
  return (
    <div>
      <button onClick={handleLogout}>Logout</button>
      <h1>Welcome to Dashboard, {username}</h1>
    </div>
  );
};

export default Dashboard;

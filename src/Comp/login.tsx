import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../redux/loginSlice";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../redux/store";
import { sessionKeys } from "../constants";

const Login: React.FC = () => {
  const navigate = useNavigate();

  const [username, setusername] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch<AppDispatch>();
  const handleLogin = async () => {
    if (username === "venkat" && password === "12345") {
      const user = { username }; 
      dispatch(login(user)); 
      sessionStorage.setItem(sessionKeys.userName, username);
      navigate("/dashboard");
    } else {
      alert("login failed invalid user name or password");
    }
  };

  const handlesignup = () => {
    navigate("/sign-up");
  };

  return (
    <>
      <div>
        <button onClick={() => handlesignup()} className="signupbtn">
          Sign up
        </button>
      </div>
      <div className="body-content">
        <div className="wrapper">
          <h1>Login</h1>

          <form onSubmit={(e) => e.preventDefault()}>
            <div className="field name">
              <div className="input-area">
                <input
                  placeholder="UserName"
                  type="text"
                  value={username}
                  onChange={(e) => setusername(e.target.value)}
                />
              </div>
            </div>

            <div className="field password">
              <div className="input-area">
                <input
                  placeholder="Password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <button type="submit" className="submit-btn" onClick={handleLogin}>
              Login
            </button>
            <div className="signup-link">
              Don't Have an account ?
              <a href="" onClick={handlesignup}>
                Signup Now
              </a>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default Login;

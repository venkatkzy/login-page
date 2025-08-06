import React from "react";
import { useNavigate } from "react-router-dom";


const Signup: React.FC = () => {
  const navigate = useNavigate();

  const handlegoback = () => {
    navigate("/login");
  };
  
  return (
    <div>
      <button onClick={handlegoback} className="login">
        Go back to login page
      </button>
      <h1>Welcome to signup</h1>
      <form>
        <h1>sign UP</h1>

        <div>
          <label>Username: </label>
          <input type="text" />
        </div>
        <br />
        <label>Create password: </label>
        <input type="password" />
        <br />
        <br />
        <button>sign up</button>
      </form>
    </div>
  );
};

export default Signup;

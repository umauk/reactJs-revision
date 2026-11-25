import { LOGO_URL } from "../utils/constants";
import { useState } from "react";

const HeadingComponent = () => {
  const [btnName, setBtnName] = useState("Login");
  return (
    <div className="heading">
      <div className="logo">
        <img
          src={LOGO_URL}
          alt="Logo"
        />
      </div>

      <div className="nav-items">
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Contact</li>
          <li>Cart</li>
          <button className="login" onClick={() => {
            if(btnName === "Login") {
              setBtnName("Logout");
            } else {
              setBtnName("Login");
            }
          }}>
            {btnName}
          </button>
        </ul>
      </div>
    </div>
  );
};

export default HeadingComponent;
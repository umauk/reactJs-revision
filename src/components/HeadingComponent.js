import { LOGO_URL } from "../utils/constants";
const HeadingComponent = () => {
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
        </ul>
      </div>
    </div>
  );
};

export default HeadingComponent;
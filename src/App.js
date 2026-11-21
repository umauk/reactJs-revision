import react from "react";
import reactDOM from "react-dom/client";
import "./App.css";
import HeadingComponent from "./components/HeadingComponent";
import Body from "./components/Body";












const App = () => {
  return (
    <div>
      <HeadingComponent/>
      <Body/>
    </div>
  );
};

const root = reactDOM.createRoot(document.getElementById("root"));
root.render(<App />);

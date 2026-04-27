import "./Sidebar.css";
import Navigator from "../Navigator/Navigator";
import { useState } from "react";

const Sidebar = () => {
  const [showPriority, setShowPriority] = useState(false);

  const priorityDropdown = () => {
    setShowPriority(!showPriority);
  };
  return (
    <div className="sidebar">
      <Navigator
        toEndPoint={"/"}
        label={"Back to Home"}
        buttonClass={"sidebar-home-btn"}
      />
      <ul>
        <li>Dashboard</li>
        <li>Completed</li>

        <li onClick={priorityDropdown} className={`dropdown ${showPriority ? "active" : ""}`}>Priority</li>

        {showPriority && (
          <ul className="dropdown-menu">
            <li>High</li>
            <li>Medium</li>
            <li>Low</li>
          </ul>
        )}
        <li>Settings</li>
      </ul>
    </div>
  );
};

export default Sidebar;

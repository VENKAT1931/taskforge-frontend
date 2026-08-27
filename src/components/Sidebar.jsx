import { Link, useNavigate } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  const role = localStorage.getItem("role");
  const navigate = useNavigate();

const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  localStorage.removeItem("userId");

  navigate("/");
};
  return (
    <div className="sidebar">

      <h2 className="sidebar-title">Menu</h2>

      <Link to="/dashboard" className="sidebar-link">
        📊 Dashboard
      </Link>

      <Link to="/my-tasks" className="sidebar-link">
        ✅ My Tasks
      </Link>

{role === "ADMIN" && (
    <Link to="/all-tasks" className="sidebar-link">
        📋 All Tasks
    </Link>
)}

      {role === "ADMIN" && (
    <Link to="/users" className="sidebar-link">
        👥 Users
    </Link>
)}

      {role === "ADMIN" && (
    <Link to="/create-task" className="sidebar-link">
        ➕ Create Task
    </Link>
)}

      <Link to="/settings" className="sidebar-link">
        ⚙️ Settings
      </Link>

      <div
  className="sidebar-logout"
  onClick={handleLogout}
>
  🚪 Logout
</div>

    </div>
  );
}

export default Sidebar;
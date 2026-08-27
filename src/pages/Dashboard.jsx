import "./Dashboard.css";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import DashboardCards from "../components/DashboardCards";
// import { getMyTasks } from "../services/api";
import { getDashboardStats } from "../services/api";
function Dashboard() {

  const role = localStorage.getItem("role");
  const userId = localStorage.getItem("userId");
  // const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({
    totalTasks: 0,
    completedTasks: 0,
    pendingTasks: 0,
    totalUsers: 0,
});
useEffect(() => {

    const loadDashboardStats = async () => {

        try {

            const data = await getDashboardStats();

            console.log(data);

            setStats(data);

        } catch (error) {

            console.error("Failed to load dashboard statistics", error);

        }

    };

    loadDashboardStats();

}, []);

  return (
    <div>

      <Navbar />

      <div className="dashboard-layout">

        <Sidebar />

        <main className="dashboard-content">

          <h1 className="dashboard-title">
            Dashboard
          </h1>

          <hr className="dashboard-divider" />

          <h2 className="dashboard-heading">
            Welcome to TaskForge
          </h2>

          <p className="dashboard-info">
            <strong>Role:</strong> {role}
          </p>

          <p className="dashboard-info">
            <strong>User ID:</strong> {userId}
          </p>

          <DashboardCards stats={stats} />
          <h3 className="dashboard-success">
            🎉 Login Successful
          </h3>

          <p className="dashboard-message">
            Your JWT token is securely stored in Local Storage.
          </p>

        </main>

      </div>

    </div>
  );
}

export default Dashboard;
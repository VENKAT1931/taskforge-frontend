import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import "./CreateTask.css";
import { getUsers, createTask } from "../services/api";

function CreateTask() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [users, setUsers] = useState([]);
  const [assignedUser, setAssignedUser] = useState("");
  const navigate = useNavigate();
  const role = localStorage.getItem("role");
  useEffect(() => {

    if (role !== "ADMIN") {

        navigate("/dashboard");

    }

}, [navigate, role]);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const data = await getUsers();

        setUsers(data);

        console.log(data);
      } catch (error) {
        console.error("Failed to load users", error);
      }
    };

    loadUsers();
  }, []);

  // ===========================
  // CREATE TASK
  // ===========================

  const handleCreateTask = async () => {
    try {
      const task = {
        title,
        description,
        assignedTo: {
          id: assignedUser,
        },
      };

      const response = await createTask(task);

      console.log("Task Created:", response);

      alert("Task created successfully!");
      setTitle("");
setDescription("");
setAssignedUser("");
navigate("/dashboard");
    } catch (error) {
      console.error(error);

      alert("Failed to create task");
    }
  };

  return (
    <div>
      <Navbar />

      <div className="dashboard-layout">
        <Sidebar />

        <div className="main-content">
          <h1>Create New Task</h1>

          <hr />

          <div className="create-task-container">
            <label>Task Title</label>

            <input
              type="text"
              placeholder="Enter task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <label>Description</label>

            <textarea
              rows="5"
              placeholder="Enter task description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <label>Assign User</label>

            <select
              value={assignedUser}
              onChange={(e) => setAssignedUser(e.target.value)}
            >
              <option value="">Select User</option>

              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.email}
                </option>
              ))}
            </select>

            <button onClick={handleCreateTask}>
  Create Task
</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateTask;
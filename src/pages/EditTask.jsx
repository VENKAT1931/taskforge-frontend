import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import "./EditTask.css";
import {
  getUsers,
  getTaskById,
  updateTask,
} from "../services/api";

function EditTask() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [users, setUsers] = useState([]);
  const [assignedUser, setAssignedUser] = useState("");
  const navigate = useNavigate();
  const { id } = useParams();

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
    const loadTask = async () => {

  try {

    const task = await getTaskById(id);

    console.log(task);

    setTitle(task.title);
    setDescription(task.description);

    if (task.assignedTo) {
      setAssignedUser(task.assignedTo.id);
    }

  } catch (error) {

    console.error("Failed to load task", error);

  }

};

    loadUsers();
    loadTask();
  }, [id]);

  // ===========================
  // CREATE TASK
  // ===========================

  const handleUpdateTask = async () => {
    try {
      const task = {
        title,
        description,
        assignedTo: {
          id: assignedUser,
        },
      };

      const response = await updateTask(id, task);

        console.log("Task Updated:", response);

        alert("Task updated successfully!");
      setTitle("");
setDescription("");
setAssignedUser("");
navigate("/all-tasks");    } catch (error) {
      console.error(error);

      alert("Failed to update task");
    }
  };

  return (
    <div>
      <Navbar />

      <div className="dashboard-layout">
        <Sidebar />

        <div className="main-content">
          <h1>Edit Task</h1>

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

            <button onClick={handleUpdateTask}>
  Update Task
</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EditTask;
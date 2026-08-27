import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import "./AllTasks.css";
import {
  getAllTasks,
  deleteTask,
} from "../services/api";

function AllTasks() {
    const [tasks, setTasks] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");

    const navigate = useNavigate();
    const role = localStorage.getItem("role");

    useEffect(() => {

    if (role !== "ADMIN") {

        navigate("/dashboard");

    }

}, [navigate, role]);

    useEffect(() => {

    const loadTasks = async () => {

        try {

            const data = await getAllTasks();

            setTasks(data);

            console.log(data);

        } catch (error) {

            console.error("Failed to load tasks", error);

        }

    };



    loadTasks();

}, []);

const handleDeleteTask = async (id) => {

    try {

        const confirmDelete = window.confirm(
    "Are you sure you want to delete this task?"
);

if (!confirmDelete) {
    return;
}

        await deleteTask(id);

        setTasks(tasks.filter(task => task.id !== id));

        alert("Task deleted successfully!");

    } catch (error) {

        console.error(error);

        alert("Failed to delete task");

    }

};
const filteredTasks = tasks.filter((task) => {

    const matchesSearch =

        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||

        task.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =

        statusFilter === "ALL" ||

        task.status === statusFilter;

    return matchesSearch && matchesStatus;

});

    return (

        <div>

            <Navbar />

            <div className="dashboard-layout">

                <Sidebar />

                <div className="main-content">

                    <h1>All Tasks</h1>

                    <hr />

                    <div className="all-tasks-container">

                        <div className="table-toolbar">

<input
    type="text"
    placeholder="🔍 Search tasks..."
    className="search-box"
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
/>

    <select
    className="filter-dropdown"
    value={statusFilter}
    onChange={(e) => setStatusFilter(e.target.value)}
>
    <option value="ALL">All Status</option>
    <option value="PENDING">Pending</option>
    <option value="COMPLETED">Completed</option>
</select>

</div>

                        <table className="tasks-table">

                            <thead>

                                <tr>

                                    <th>Title</th>
                                    <th>Description</th>
                                    <th>Assigned To</th>
                                    <th>Status</th>
                                    <th>Actions</th>

                                </tr>

                            </thead>

<tbody>

    {filteredTasks.length > 0 ? (

        filteredTasks.map((task) => (

            <tr key={task.id}>

                <td>
                    #{task.id} - {task.title}
                </td>

                <td>{task.description}</td>

                <td>{task.assignedTo}</td>

                <td>
                    <span
                        className={
                            task.status === "COMPLETED"
                                ? "status-completed"
                                : "status-pending"
                        }
                    >
                        {task.status}
                    </span>
                </td>

                <td className="actions-cell">

                    <button
                        className="edit-btn"
                        onClick={() => navigate(`/edit-task/${task.id}`)}
                    >
                        ✏️ Edit
                    </button>

                    <button
                        className="delete-btn"
                        onClick={() => handleDeleteTask(task.id)}
                    >
                        🗑 Delete
                    </button>

                </td>

            </tr>

        ))

    ) : (

        <tr>
            <td colSpan="5" className="no-tasks">
                🔍 No tasks found.
                <br />
                Try changing your search or filter.
            </td>
        </tr>

    )}

</tbody>

                        </table>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default AllTasks;
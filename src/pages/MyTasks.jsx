import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import "./MyTasks.css";
// import { getMyTasks } from "../services/api";
import { getMyTasks, updateTaskStatus } from "../services/api";
function MyTasks() {

  const [tasks, setTasks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {

    const loadTasks = async () => {

      try {

        const data = await getMyTasks();

        console.log(data);

        setTasks(data);

      } catch (error) {

        console.error("Failed to load tasks", error);

      }

    };

    loadTasks();

  }, []);

  const handleStatusChange = async (taskId, newStatus) => {

    try {

        await updateTaskStatus(taskId, newStatus);

        setTasks((previousTasks) =>
            previousTasks.map((task) =>
                task.id === taskId
                    ? { ...task, status: newStatus }
                    : task
            )
        );



        alert("Task status updated successfully!");

    } catch (error) {

        console.error(error);

        alert("Failed to update task status.");

    }

};

const filteredTasks = tasks.filter((task) =>

    task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||

    task.description.toLowerCase().includes(searchTerm.toLowerCase())

);



  return (

    <div>

      <Navbar />

      <div className="dashboard-layout">

        <Sidebar />

        <div className="main-content">

          <h1>My Tasks</h1>

<hr />

<div className="table-toolbar">

    <input
        type="text"
        placeholder="🔍 Search my tasks..."
        className="search-box"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
    />

</div>

<div className="tasks-container">

            {filteredTasks.length === 0 ? (

              <h3>No Tasks Assigned</h3>

            ) : (

              filteredTasks.map((task) => (

                <div
                  key={task.id}
                  className="task-card"
                >

                  <h2>{task.title}</h2>

                  <p>{task.description}</p>

<select
    className="status-dropdown"
    value={task.status}
    onChange={(e) =>
        handleStatusChange(task.id, e.target.value)
    }
>
    <option value="PENDING">PENDING</option>
    <option value="COMPLETED">COMPLETED</option>
</select>

                </div>

              ))

            )}

          </div>

        </div>

      </div>

    </div>

  );

}

export default MyTasks;
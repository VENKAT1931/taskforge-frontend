import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CreateTask from "./pages/CreateTask";
import MyTasks from "./pages/MyTasks";
import AllTasks from "./pages/AllTasks";
import EditTask from "./pages/EditTask";
import Users from "./pages/Users";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/create-task" element={<CreateTask />} />
        <Route path="/my-tasks" element={<MyTasks />} />
        <Route path="/all-tasks" element={<AllTasks />} />
        <Route path="/edit-task/:id" element={<EditTask />} />
        <Route path="/users" element={<Users />} />
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;
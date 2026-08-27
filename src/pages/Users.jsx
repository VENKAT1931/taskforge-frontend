import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { getUsers } from "../services/api";

function Users() {

  const [users, setUsers] = useState([]);

  useEffect(() => {

    const loadUsers = async () => {

      try {

        const data = await getUsers();

        console.log("Users:", data);

        setUsers(data);

      } catch (error) {

        console.error("Failed to load users", error);

      }

    };

    loadUsers();

  }, []);

  return (
    <div>

      <Navbar />

      <div className="dashboard-layout">

        <Sidebar />

        <main className="main-content">

          <h1>Users</h1>

          <hr />

          {users.length === 0 ? (

            <h3>No Users Found</h3>

          ) : (

            users.map((user) => (

              <div key={user.id}>

                <h3>{user.email}</h3>

                <p>
                  <strong>Role:</strong> {user.role}
                </p>

              </div>

            ))

          )}

        </main>

      </div>

    </div>
  );
}

export default Users;
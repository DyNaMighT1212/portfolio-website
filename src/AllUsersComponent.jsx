import React, { useState } from "react";
import { users as userData } from "./users";
import SingleUserComponent from "./SingleUserComponent";

function AllUsersComponent() {
  const [allUsers, setAllUsers] = useState([]);
  const [showUsers, setShowUsers] = useState(false);

  
  const handleAddAll = () => {
    setAllUsers(userData);
    setShowUsers(true);
  };

  
  const handleDeleteAll = () => {
    setAllUsers([]);
    setShowUsers(false);
  };

  
  const deleteUser = (id) => {
    const updatedUsers = allUsers.filter((user) => user.id !== id);
    setAllUsers(updatedUsers);

    
    if (updatedUsers.length === 0) {
      setShowUsers(false);
    }
  };

  return (
    <div>
      <h2>User Management</h2>

      
      {!showUsers ? (
        <button onClick={handleAddAll}>Add All Users</button>
      ) : (
        <button onClick={handleDeleteAll}>Delete All Users</button>
      )}

      
      {showUsers && (
        <table border="1" style={{ marginTop: "10px" }}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Address</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {allUsers.map((user) => (
              <SingleUserComponent
                key={user.id}
                user={user}
                deleteUser={deleteUser}
              />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AllUsersComponent;
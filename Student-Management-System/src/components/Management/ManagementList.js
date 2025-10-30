import React from "react";

function ManagementList() {
  const management = [
    { role: "Chairman", name: "Dr. A Kumar" },
    { role: "Vice Chairman", name: "Mr. Reddy" },
    { role: "Principal", name: "Dr. S Sharma" },
    { role: "Dean", name: "Prof. Rao" }
  ];

  return (
    <table border="1" style={{ margin: "10px", width: "100%" }}>
      <thead>
        <tr>
          <th>Role</th>
          <th>Name</th>
        </tr>
      </thead>
      <tbody>
        {management.map((m, i) => (
          <tr key={i}>
            <td>{m.role}</td>
            <td>{m.name}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ManagementList;

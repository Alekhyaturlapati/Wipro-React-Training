import React from "react";

function StaffList({ staff, removeStaff }) {
  return (
    <table border="1" style={{ margin: "10px", width: "100%" }}>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Subject</th>
          <th>Branch</th>
          <th>Salary</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {staff.map((m) => (
          <tr key={m.id}>
            <td>{m.id}</td>
            <td>{m.name}</td>
            <td>{m.subject}</td>
            <td>{m.branch}</td>
            <td>{m.salary}</td>
            <td><button onClick={() => removeStaff(m.id)}>Remove</button></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default StaffList;

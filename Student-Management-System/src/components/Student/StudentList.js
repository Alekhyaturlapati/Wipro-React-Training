import React from "react";

function StudentList({ students, removeStudent }) {
  return (
    <table border="1" style={{ margin: "10px", width: "100%" }}>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Branch</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {students.map((s) => (
          <tr key={s.id}>
            <td>{s.id}</td>
            <td>{s.name}</td>
            <td>{s.branch}</td>
            <td><button onClick={() => removeStudent(s.id)}>Remove</button></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default StudentList;

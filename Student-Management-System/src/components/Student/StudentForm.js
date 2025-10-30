import React, { useState } from "react";

function StudentForm({ addStudent }) {
  const [student, setStudent] = useState({ id: "", name: "", branch: "" });

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!student.id || !student.name || !student.branch) return;
    addStudent(student);
    setStudent({ id: "", name: "", branch: "" });
  };

  return (
    <form onSubmit={handleSubmit} style={{ margin: "10px" }}>
      <input name="id" value={student.id} onChange={handleChange} placeholder="ID" />
      <input name="name" value={student.name} onChange={handleChange} placeholder="Name" />
      <input name="branch" value={student.branch} onChange={handleChange} placeholder="Branch" />
      <button type="submit">Add Student</button>
    </form>
  );
}

export default StudentForm;

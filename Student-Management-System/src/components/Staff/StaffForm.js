import React, { useState } from "react";

function StaffForm({ addStaff }) {
  const [staff, setStaff] = useState({ id: "", name: "", subject: "", branch: "", salary: "" });

  const handleChange = (e) => {
    setStaff({ ...staff, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!staff.id || !staff.name) return;
    addStaff(staff);
    setStaff({ id: "", name: "", subject: "", branch: "", salary: "" });
  };

  return (
    <form onSubmit={handleSubmit} style={{ margin: "10px" }}>
      <input name="id" value={staff.id} onChange={handleChange} placeholder="ID" />
      <input name="name" value={staff.name} onChange={handleChange} placeholder="Name" />
      <input name="subject" value={staff.subject} onChange={handleChange} placeholder="Subject" />
      <input name="branch" value={staff.branch} onChange={handleChange} placeholder="Branch" />
      <input name="salary" value={staff.salary} onChange={handleChange} placeholder="Salary" />
      <button type="submit">Add Staff</button>
    </form>
  );
}

export default StaffForm;

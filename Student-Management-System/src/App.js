import React, { useState, useEffect } from "react";
import Header from "./components/Header.class";
import StudentList from "./components/Student/StudentList";
import StudentForm from "./components/Student/StudentForm";
import StaffList from "./components/Staff/StaffList";
import StaffForm from "./components/Staff/StaffForm";
import ManagementList from "./components/Management/ManagementList";
import FeesList from "./components/Fees/FeesList";
import "./App.css";

function App() {
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("students");
    return saved ? JSON.parse(saved) : [];
  });

  const [staff, setStaff] = useState(() => {
    const saved = localStorage.getItem("staff");
    return saved ? JSON.parse(saved) : [];
  });

  const [tab, setTab] = useState("dashboard");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem("staff", JSON.stringify(staff));
  }, [staff]);

  const addStudent = (student) => setStudents([...students, student]);
  const removeStudent = (id) => setStudents(students.filter((s) => s.id !== id));

  const addStaff = (member) => setStaff([...staff, member]);
  const removeStaff = (id) => setStaff(staff.filter((s) => s.id !== id));

  const filteredStudents = students.filter(
    (s) =>
      s.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.mobile?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="dashboard">
      <Header />

      <nav className="nav-tabs">
        <button
          className={tab === "dashboard" ? "active" : ""}
          onClick={() => setTab("dashboard")}
        >
          🏠 Dashboard
        </button>
        <button
          className={tab === "students" ? "active" : ""}
          onClick={() => setTab("students")}
        >
          👨‍🎓 Students
        </button>
        <button
          className={tab === "staff" ? "active" : ""}
          onClick={() => setTab("staff")}
        >
          👨‍🏫 Staff
        </button>
        <button
          className={tab === "management" ? "active" : ""}
          onClick={() => setTab("management")}
        >
          🏢 Management
        </button>
        <button
          className={tab === "fees" ? "active" : ""}
          onClick={() => setTab("fees")}
        >
          💰 Fees
        </button>
      </nav>

      {/* Tab Content */}
      <div className="content-box">
        {tab === "dashboard" && (
          <p className="description">Welcome to Our College 🎓</p>
        )}

        {tab === "students" && (
          <>
            <div
              className="student-actions"
              style={{ display: "flex", gap: "10px", marginBottom: "10px" }}
            >
              <StudentForm addStudent={addStudent} />
              <div
                className="search-box"
                style={{
                  background: "white",
                  padding: "10px",
                  borderRadius: "8px",
                }}
              >
                <input
                  type="text"
                  placeholder="Search by Name, Email, Mobile"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{ padding: "5px", marginRight: "5px" }}
                />
                <button onClick={() => setSearchQuery(searchQuery)}>
                  🔍 Search
                </button>
              </div>
            </div>
            <StudentList
              students={filteredStudents}
              removeStudent={removeStudent}
            />
          </>
        )}

        {tab === "staff" && (
          <>
            <StaffForm addStaff={addStaff} />
            <StaffList staff={staff} removeStaff={removeStaff} />
          </>
        )}

        {tab === "management" && <ManagementList />}
        {tab === "fees" && <FeesList />}
      </div>
    </div>
  );
}

export default App;

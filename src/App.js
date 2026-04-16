import React, { useState, useEffect } from "react";
import Profile from "./components/Profile";
import EditProfile from "./components/EditProfile";
import Registration from "./components/Registration";
import "./styles.css";

export default function App() {
  const [student, setStudent] = useState(null);
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    const data = localStorage.getItem("studentData");
    if (data) setStudent(JSON.parse(data));
  }, []);

  useEffect(() => {
    if (student) localStorage.setItem("studentData", JSON.stringify(student));
  }, [student]);

  return (
    <div className="container">
      <h1>24WH1A05X2 - Student Profile</h1>
      {!student ? (
        <Registration setStudent={setStudent} />
      ) : editMode ? (
        <>
          <EditProfile student={student} setStudent={setStudent} setEditMode={setEditMode} />
          <button className="btn-secondary" onClick={() => setEditMode(false)}>← Back</button>
        </>
      ) : (
        <>
          <Profile student={student} setEditMode={setEditMode} />
          <button className="btn-danger" onClick={() => {
            localStorage.removeItem("studentData");
            setStudent(null);
          }}>Reset</button>
        </>
      )}
    </div>
  );
}
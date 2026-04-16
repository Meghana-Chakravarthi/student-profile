import React from "react";

export default function Profile({ student, setEditMode }) {
  return (
    <div className="card">
      <h2 className="card-header">Your Profile</h2>
      {Object.entries(student).map(([key, value]) => (
        <div key={key} className="profile-row">
          <span className="profile-label">{key.charAt(0).toUpperCase() + key.slice(1)}:</span>
          <span className="profile-value">{value}</span>
        </div>
      ))}
      <button className="btn-primary" onClick={() => setEditMode(true)}>Edit Profile</button>
    </div>
  );
}
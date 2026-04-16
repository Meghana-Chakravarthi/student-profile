import React, { useState } from "react";

export default function EditProfile({ student, setStudent, setEditMode }) {
  const [formData, setFormData] = useState(student);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const err = {};
    if (!formData.name.trim()) err.name = "Name required";
    if (!formData.roll.trim()) err.roll = "Roll required";
    if (!formData.branch.trim()) err.branch = "Branch required";
    if (!formData.email.trim()) err.email = "Email required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) err.email = "Invalid email";
    return err;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validate();
    if (Object.keys(err).length > 0) {
      setErrors(err);
      return;
    }
    setStudent(formData);
    setEditMode(false);
  };

  return (
    <div className="card">
      <h2 className="card-header">Edit Profile</h2>
      <form onSubmit={handleSubmit}>
        {["name", "roll", "branch", "email"].map((field) => (
          <div key={field} className="form-group">
            <label>{field.charAt(0).toUpperCase() + field.slice(1)}</label>
            <input
              type={field === "email" ? "email" : "text"}
              value={formData[field]}
              onChange={(e) => {
                setFormData({ ...formData, [field]: e.target.value });
                if (errors[field]) setErrors({ ...errors, [field]: "" });
              }}
            />
            {errors[field] && <div className="error">{errors[field]}</div>}
          </div>
        ))}
        <div className="btn-group">
          <button type="submit" className="btn-primary">Save</button>
          <button type="button" className="btn-secondary" onClick={() => setEditMode(false)}>Cancel</button>
        </div>
      </form>
    </div>
  );
}
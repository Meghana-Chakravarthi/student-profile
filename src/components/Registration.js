import React, { useState } from "react";

export default function Registration({ setStudent }) {
  const [data, setData] = useState({ name: "", roll: "", branch: "", email: "" });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const err = {};
    if (!data.name.trim()) err.name = "Name required";
    if (!data.roll.trim()) err.roll = "Roll required";
    if (!data.branch.trim()) err.branch = "Branch required";
    if (!data.email.trim()) err.email = "Email required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) err.email = "Invalid email";
    return err;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validate();
    if (Object.keys(err).length > 0) {
      setErrors(err);
      return;
    }
    localStorage.setItem("studentData", JSON.stringify(data));
    setStudent(data);
  };

  return (
    <div className="card">
      <h2 className="card-header">Registration</h2>
      <form onSubmit={handleSubmit}>
        {["name", "roll", "branch", "email"].map((field) => (
          <div key={field} className="form-group">
            <label>{field.charAt(0).toUpperCase() + field.slice(1)}</label>
            <input
              type={field === "email" ? "email" : "text"}
              placeholder={field}
              value={data[field]}
              onChange={(e) => {
                setData({ ...data, [field]: e.target.value });
                if (errors[field]) setErrors({ ...errors, [field]: "" });
              }}
            />
            {errors[field] && <div className="error">{errors[field]}</div>}
          </div>
        ))}
        <button type="submit" className="btn-primary">Create Profile</button>
      </form>
    </div>
  );
}

import React, { useState } from "react";

function Registration() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    pan: "",
    dob: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    console.log("Registration Data:", formData);
    alert("Registration successful! Please login.");
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", textAlign: "center" }}>
      <h2>Create Account</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="fullName" placeholder="Full Name" onChange={handleChange} required /><br /><br />
        <input type="email" name="email" placeholder="Email" onChange={handleChange} required /><br /><br />
        <input type="text" name="mobile" placeholder="Mobile Number" onChange={handleChange} required /><br /><br />
        <input type="text" name="pan" placeholder="PAN Number" onChange={handleChange} required /><br /><br />
        <input type="date" name="dob" onChange={handleChange} required /><br /><br />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required /><br /><br />
        <input type="password" name="confirmPassword" placeholder="Confirm Password" onChange={handleChange} required /><br /><br />
        <button type="submit">Register</button>
      </form>
      <p>Already have an account? <a href="/login">Login here</a></p>
    </div>
  );
}

export default Registration;

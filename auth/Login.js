import React, { useState } from "react";

function Login() {
  const [formData, setFormData] = useState({
    clientId: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login Data:", formData);
    alert("Login successful! Redirecting to dashboard...");
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", textAlign: "center" }}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="clientId" placeholder="Client ID" onChange={handleChange} required /><br /><br />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required /><br /><br />
        <button type="submit">Login</button>
      </form>
      <p>Forgot password?</p>
      <p>Don’t have an account? <a href="/register">Register here</a></p>
    </div>
  );
}

export default Login;


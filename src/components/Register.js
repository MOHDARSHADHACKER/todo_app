import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; // ✅ added

function Register() {
  const navigate = useNavigate(); // ✅ added

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({});

  // ✅ Validation
  const validate = () => {
    let err = {};

    if (!name.trim()) {
      err.name = "Name is required";
    } else if (name.length < 3) {
      err.name = "Minimum 3 characters";
    }

    if (!email) {
      err.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      err.email = "Invalid email format";
    }

    if (!password) {
      err.password = "Password is required";
    } else if (password.length < 6) {
      err.password = "Minimum 6 characters";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      const resp = await axios.post(
        "http://localhost:4000/api/auth/register",
        { name, email, password }
      );

      alert(resp?.data?.message);

      // ✅ redirect to login
      navigate("/");

    } catch (err) {
      alert("Registration Failed");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="card p-4 shadow" style={{ width: "380px" }}>
        
        <h3 className="text-center mb-3">Register</h3>

        <form onSubmit={handleRegister}>
          
          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Name"
              onChange={(e) => setName(e.target.value)}
            />
            <small className="text-danger">{errors.name}</small>
          </div>

          <div className="mb-3">
            <input
              type="email"
              className="form-control"
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
            />
            <small className="text-danger">{errors.email}</small>
          </div>

          <div className="mb-3">
            <input
              type="password"
              className="form-control"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
            />
            <small className="text-danger">{errors.password}</small>
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Register
          </button>

        </form>

      </div>
    </div>
  );
}

export default Register;

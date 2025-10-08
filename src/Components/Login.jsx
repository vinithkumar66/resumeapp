import React, { useState } from "react";
import { Button, Form } from "react-bootstrap";
import { useNavigate, useLocation } from "react-router-dom";
import { useUser } from "../Context/UserContext";

function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const { registeredUser, login } = useUser();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!registeredUser) {
      setError("No registered user found. Please register first.");
      return;
    }
    if (
      registeredUser.email === formData.email &&
      registeredUser.password === formData.password
    ) {
      login(registeredUser);
      const last = localStorage.getItem("lastPath") || "/home";
      navigate(last, { replace: true });
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100">
      <div className="card p-4" style={{ width: 400 }}>
        <h2 className="text-center mb-4">Login</h2>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
            />
          </Form.Group>

          {error && <div className="text-danger mb-2">{error}</div>}

          <Button type="submit" className="w-100">
            Login
          </Button>
        </Form>
      </div>
    </div>
  );
}

export default Login;

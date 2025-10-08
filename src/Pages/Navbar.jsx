// src/Pages/Navbar.jsx
import React from "react";
import { Navbar, Nav, NavDropdown } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useUser } from "../Context/UserContext";

function NavbarSection() {
  const navigate = useNavigate();
  const { user, logout } = useUser();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="px-4">
      <Navbar.Brand style={{ cursor: "pointer" }} onClick={() => navigate("/")}>
        Resume Builder
      </Navbar.Brand>
      <Navbar.Collapse className="justify-content-end">
        <Nav>
          {!user && (
            <Nav.Link onClick={() => navigate("/login")}>Login</Nav.Link>
          )}
          {!user && <Nav.Link onClick={() => navigate("/")}>Register</Nav.Link>}
          {user && <Nav.Link onClick={() => navigate("/home")}>Home</Nav.Link>}
          {/* {user && (
            <Nav.Link onClick={() => navigate("/dashboard")}>
              Dashboard
            </Nav.Link>
          )} */}
          {user && (
            <NavDropdown
              // show={"profile"}
              title={user.name || "Profile"}
              id="nav-dropdown"
              align="end"
            >
              <NavDropdown.Item onClick={handleLogout}>Logout</NavDropdown.Item>
            </NavDropdown>
          )}
        </Nav>
      </Navbar.Collapse>
    </Navbar>
  );
}

export default NavbarSection;
